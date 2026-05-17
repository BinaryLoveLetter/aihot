import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
let supabaseClient = null;

function getSupabase() {
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required when USE_SUPABASE=true');
  }

  if (!supabaseClient) {
    supabaseClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    });
  }

  return supabaseClient;
}

function toHotspotRow(item) {
  return {
    id: item.id,
    title: item.title,
    summary: item.summary || '',
    content: item.content || '',
    source: item.source,
    source_url: item.sourceUrl || '',
    category: item.category,
    hot_index: item.hotIndex || 0,
    trend: item.trend || 'stable',
    credibility: item.credibility ?? 50,
    credibility_reason: item.credibilityReason || '',
    time: item.time,
    image: item.image || '',
    first_seen_at: item.firstSeenAt || item.time,
    updated_at: item.updatedAt || new Date().toISOString()
  };
}

function fromHotspotRow(row) {
  return {
    id: row.id,
    title: row.title,
    summary: row.summary || '',
    content: row.content || '',
    source: row.source,
    sourceUrl: row.source_url || '',
    category: row.category,
    hotIndex: row.hot_index || 0,
    trend: row.trend || 'stable',
    credibility: row.credibility ?? 50,
    credibilityReason: row.credibility_reason || '',
    time: row.time,
    image: row.image || '',
    firstSeenAt: row.first_seen_at,
    updatedAt: row.updated_at
  };
}

function toNotificationRow(notification) {
  return {
    id: notification.id,
    title: notification.title,
    content: notification.content || '',
    hotspots: typeof notification.hotspots === 'string'
      ? JSON.parse(notification.hotspots || '[]')
      : notification.hotspots || [],
    sent_at: notification.sentAt,
    status: notification.status || 'success'
  };
}

function fromNotificationRow(row) {
  return {
    id: row.id,
    title: row.title,
    content: row.content || '',
    hotspots: row.hotspots || [],
    sentAt: row.sent_at,
    status: row.status || 'success'
  };
}

async function runQuery(query) {
  const { data, error, count } = await query;
  if (error) {
    throw error;
  }
  return { data, count };
}

export const supabaseHotspotRepository = {
  async getAll(category, limit = 20, offset = 0, startTime = null) {
    let query = getSupabase()
      .from('hotspots')
      .select('*')
      .order('hot_index', { ascending: false })
      .range(offset, offset + limit - 1);

    if (category && category !== 'all') {
      query = query.eq('category', category);
    }

    if (startTime) {
      query = query.gte('time', startTime);
    }

    const { data } = await runQuery(query);
    return (data || []).map(fromHotspotRow);
  },

  async count(category, startTime = null) {
    let query = getSupabase()
      .from('hotspots')
      .select('id', { count: 'exact', head: true });

    if (category && category !== 'all') {
      query = query.eq('category', category);
    }

    if (startTime) {
      query = query.gte('time', startTime);
    }

    const { count } = await runQuery(query);
    return count || 0;
  },

  async getById(id) {
    const { data } = await runQuery(
      getSupabase().from('hotspots').select('*').eq('id', id).maybeSingle()
    );
    return data ? fromHotspotRow(data) : null;
  },

  async getRelated(id, category, limit = 3) {
    const { data } = await runQuery(
      getSupabase()
        .from('hotspots')
        .select('*')
        .eq('category', category)
        .neq('id', id)
        .order('hot_index', { ascending: false })
        .limit(limit)
    );
    return (data || []).map(fromHotspotRow);
  },

  async insertMany(hotspots) {
    if (!hotspots.length) return;

    const rows = hotspots.map((item) => toHotspotRow({
      ...item,
      updatedAt: new Date().toISOString()
    }));

    await runQuery(
      getSupabase()
        .from('hotspots')
        .upsert(rows, { onConflict: 'id' })
    );

    await runQuery(
      getSupabase()
        .from('last_update')
        .upsert({ id: 1, time: new Date().toISOString() }, { onConflict: 'id' })
    );
  },

  async getLastUpdate() {
    const { data } = await runQuery(
      getSupabase().from('last_update').select('*').eq('id', 1).maybeSingle()
    );
    return data || { id: 1, time: new Date().toISOString() };
  }
};

export const supabaseSettingsRepository = {
  async get() {
    const { data } = await runQuery(
      getSupabase().from('user_settings').select('*').eq('id', 'default').maybeSingle()
    );
    return data?.data || {
      id: 'default',
      pushEnabled: false,
      pushTime: '09:00',
      pushFrequency: 'daily',
      categories: ['all'],
      minCredibility: 50,
      wechatEnabled: false,
      wechatWebhook: null,
      wechatKey: null
    };
  },

  async update(settings) {
    await runQuery(
      getSupabase()
        .from('user_settings')
        .upsert({
          id: 'default',
          data: settings,
          updated_at: new Date().toISOString()
        }, { onConflict: 'id' })
    );
  }
};

export const supabaseNotificationRepository = {
  async getAll() {
    const { data } = await runQuery(
      getSupabase()
        .from('notifications')
        .select('*')
        .order('sent_at', { ascending: false })
        .limit(100)
    );
    return (data || []).map(fromNotificationRow);
  },

  async create(notification) {
    await runQuery(
      getSupabase()
        .from('notifications')
        .insert(toNotificationRow(notification))
    );
  }
};
