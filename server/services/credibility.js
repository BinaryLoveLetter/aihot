export function analyzeCredibility(hotspot, allHotspots) {
  let score = 50;
  let reasons = [];

  const authoritativeSources = [
    'OpenAI Blog', 'Anthropic News', 'Google DeepMind', 'NVIDIA Blog',
    'Microsoft AI Blog', 'Hugging Face Blog', 'GitHub Trending',
    '微博', '知乎', '抖音', 'B站', '人民日报', '新华社', '央视新闻'
  ];
  if (authoritativeSources.includes(hotspot.source)) {
    score += 20;
    reasons.push('来源权威');
  }

  const duplicates = allHotspots.filter(h =>
    h.id !== hotspot.id &&
    h.title.includes(hotspot.title.substring(0, 10))
  );
  if (duplicates.length >= 2) {
    score += 15;
    reasons.push('多平台交叉验证');
  } else if (duplicates.length === 1) {
    score += 5;
    reasons.push('有其他平台报道');
  }

  const timeDiff = Date.now() - new Date(hotspot.time).getTime();
  const hours = timeDiff / (1000 * 60 * 60);
  if (hours < 1) {
    score += 10;
    reasons.push('时效性强');
  } else if (hours < 6) {
    score += 5;
    reasons.push('较新');
  } else if (hours > 24) {
    score -= 10;
    reasons.push('信息较旧');
  }

  if (hotspot.hotIndex > 500000) {
    score += 10;
    reasons.push('热度高，关注度大');
  } else if (hotspot.hotIndex > 100000) {
    score += 5;
  }

  if (hotspot.sourceUrl) {
    score += 5;
    reasons.push('有原始链接');
  }

  score = Math.min(100, Math.max(0, score));

  return {
    credibility: score,
    credibilityReason: reasons.length > 0 ? reasons.join('，') : '综合评估'
  };
}
