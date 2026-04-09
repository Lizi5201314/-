## 1. 架构设计

```mermaid
  graph TD
    A[用户浏览器] --> B[React 前端应用]
    B --> C[Express 后端服务]
    C --> D[OpenAI/Anthropic API]
    C --> E[Supabase 存储/数据库]

    subgraph "前端层 (Frontend)"
        B
    end

    subgraph "后端层 (Backend)"
        C
    end

    subgraph "外部服务 (External)"
        D
        E
    end
```

## 2. 技术描述
- 前端：React@18 + TailwindCSS@3 + Vite
- 后端：Express@4 (Node.js)
- AI 模型：OpenAI GPT-4o (Vision) 或 Anthropic Claude 3.5 Sonnet
- 数据库/存储：Supabase (用于存储用户头像文件及生成记录)

## 3. 路由定义
| 路由 | 目的 |
|-------|---------|
| / | 首页，展示产品功能与入口 |
| /generate | 生成页，核心功能区 |
| /history | 历史记录页，查看已生成的头像 |
| /login | 登录页 |

## 4. API 定义

### 4.1 核心 API

**头像生成接口**
```
POST /api/generate-sketch
```
请求参数：
| 参数名 | 类型 | 是否必填 | 描述 |
|-----------|-------------|-------------|-------------|
| image     | string (base64) | 是 | 用户上传的照片数据 |
| style     | string      | 否 | 简笔画细分风格（如：极简、粗线条） |

响应结果：
| 参数名 | 类型 | 描述 |
|-----------|-------------|-------------|
| imageUrl  | string      | 生成后的简笔画头像 URL |
| taskId    | string      | 任务 ID，用于追踪 |

## 5. 服务端架构图
```mermaid
graph TD
  A[Client] --> B[Express Controller]
  B --> C[AI Service (Prompt Engineering)]
  C --> D[External AI API]
  B --> E[Storage Service]
  E --> F[(Supabase)]

  subgraph Server
      B
      C
      E
  end
```

## 6. 数据模型

### 6.1 数据模型定义
```mermaid
erDiagram
    USER ||--o{ AVATAR_RECORD : creates
    
    USER {
        uuid id PK
        string email
        timestamp created_at
    }
    AVATAR_RECORD {
        uuid id PK
        uuid user_id FK
        string original_url
        string sketch_url
        string prompt_used
        timestamp created_at
    }
```

### 6.2 数据定义语言 (DDL)
```sql
-- 用户表 (由 Supabase Auth 自动管理或手动扩展)
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    email TEXT,
    updated_at TIMESTAMP WITH TIME ZONE
);

-- 头像记录表
CREATE TABLE public.avatar_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id),
    original_url TEXT NOT NULL,
    sketch_url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 权限控制
GRANT SELECT ON public.avatar_records TO anon;
GRANT ALL PRIVILEGES ON public.avatar_records TO authenticated;
```
