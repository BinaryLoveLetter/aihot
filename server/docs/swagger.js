export const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: '热点追踪 API',
    description: '实时热点追踪系统 API 文档',
    version: '1.0.0',
    contact: {
      name: 'API Support'
    }
  },
  servers: [
    {
      url: 'http://localhost:3001',
      description: '开发服务器'
    }
  ],
  paths: {
    '/api/health': {
      get: {
        summary: '健康检查',
        tags: ['系统'],
        responses: {
          '200': {
            description: '服务正常',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'ok' },
                    timestamp: { type: 'string', format: 'date-time' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/hotspots': {
      get: {
        summary: '获取热点列表',
        tags: ['热点'],
        parameters: [
          {
            name: 'category',
            in: 'query',
            description: '分类ID',
            required: false,
            schema: { type: 'string', example: 'ai' }
          },
          {
            name: 'page',
            in: 'query',
            description: '页码',
            required: false,
            schema: { type: 'integer', default: 1 }
          },
          {
            name: 'limit',
            in: 'query',
            description: '每页数量',
            required: false,
            schema: { type: 'integer', default: 20 }
          },
          {
            name: 'timeRange',
            in: 'query',
            description: '时间范围',
            required: false,
            schema: { type: 'string', enum: ['today', 'week', 'month'] }
          }
        ],
        responses: {
          '200': {
            description: '成功返回热点列表',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    data: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Hotspot' }
                    },
                    total: { type: 'integer' },
                    page: { type: 'integer' },
                    lastUpdate: { type: 'string', format: 'date-time' }
                  }
                }
              }
            }
          }
        }
      },
      post: {
        summary: '刷新热点数据',
        tags: ['热点'],
        responses: {
          '200': {
            description: '刷新成功'
          }
        }
      }
    },
    '/api/hotspots/{id}': {
      get: {
        summary: '获取热点详情',
        tags: ['热点'],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' }
          }
        ],
        responses: {
          '200': {
            description: '成功返回热点详情',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/HotspotDetail' }
              }
            }
          },
          '404': {
            description: '热点不存在'
          }
        }
      }
    },
    '/api/blogs': {
      get: {
        summary: '获取博客列表',
        tags: ['博客'],
        parameters: [
          {
            name: 'category',
            in: 'query',
            schema: { type: 'string' }
          },
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', default: 1 }
          },
          {
            name: 'limit',
            in: 'query',
            schema: { type: 'integer', default: 20 }
          }
        ],
        responses: {
          '200': {
            description: '成功返回博客列表'
          }
        }
      }
    },
    '/api/blogs/hot/list': {
      get: {
        summary: '获取热门博客',
        tags: ['博客'],
        parameters: [
          {
            name: 'limit',
            in: 'query',
            schema: { type: 'integer', default: 10 }
          }
        ],
        responses: {
          '200': {
            description: '成功返回热门博客列表'
          }
        }
      }
    },
    '/api/categories': {
      get: {
        summary: '获取分类列表',
        tags: ['分类'],
        responses: {
          '200': {
            description: '成功返回分类列表',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Category' }
                }
              }
            }
          }
        }
      }
    },
    '/api/search': {
      get: {
        summary: '搜索热点',
        tags: ['搜索'],
        parameters: [
          {
            name: 'keyword',
            in: 'query',
            required: true,
            schema: { type: 'string' }
          },
          {
            name: 'startTime',
            in: 'query',
            schema: { type: 'string', format: 'date-time' }
          },
          {
            name: 'endTime',
            in: 'query',
            schema: { type: 'string', format: 'date-time' }
          }
        ],
        responses: {
          '200': {
            description: '成功返回搜索结果'
          }
        }
      }
    },
    '/api/settings': {
      get: {
        summary: '获取用户设置',
        tags: ['设置'],
        responses: {
          '200': {
            description: '成功返回用户设置',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/UserSettings' }
              }
            }
          }
        }
      },
      put: {
        summary: '更新用户设置',
        tags: ['设置'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UserSettings' }
            }
          }
        },
        responses: {
          '200': {
            description: '设置更新成功'
          }
        }
      }
    },
    '/api/settings/wechat/test': {
      post: {
        summary: '测试微信Webhook',
        tags: ['设置'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  webhook: { type: 'string' }
                }
              }
            }
          }
        },
        responses: {
          '200': {
            description: '测试结果',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/notifications': {
      get: {
        summary: '获取通知历史',
        tags: ['通知'],
        responses: {
          '200': {
            description: '成功返回通知列表',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Notification' }
                }
              }
            }
          }
        }
      }
    }
  },
  components: {
    schemas: {
      Hotspot: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          summary: { type: 'string' },
          content: { type: 'string' },
          source: { type: 'string' },
          sourceUrl: { type: 'string' },
          category: { type: 'string' },
          hotIndex: { type: 'integer' },
          trend: { type: 'string', enum: ['up', 'down', 'stable'] },
          credibility: { type: 'integer', minimum: 0, maximum: 100 },
          credibilityReason: { type: 'string' },
          time: { type: 'string', format: 'date-time' },
          image: { type: 'string' }
        }
      },
      HotspotDetail: {
        allOf: [
          { $ref: '#/components/schemas/Hotspot' },
          {
            type: 'object',
            properties: {
              related: {
                type: 'array',
                items: { $ref: '#/components/schemas/Hotspot' }
              }
            }
          }
        ]
      },
      Category: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          icon: { type: 'string' },
          count: { type: 'integer' }
        }
      },
      UserSettings: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          pushEnabled: { type: 'boolean' },
          pushTime: { type: 'string', example: '09:00' },
          pushFrequency: { type: 'string', enum: ['daily', 'twice-daily', 'hourly'] },
          categories: { type: 'array', items: { type: 'string' } },
          minCredibility: { type: 'integer', minimum: 0, maximum: 100 },
          wechatEnabled: { type: 'boolean' },
          wechatWebhook: { type: 'string' }
        }
      },
      Notification: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          content: { type: 'string' },
          hotspots: { type: 'array', items: { $ref: '#/components/schemas/Hotspot' } },
          sentAt: { type: 'string', format: 'date-time' },
          status: { type: 'string', enum: ['success', 'failed'] }
        }
      }
    }
  }
};
