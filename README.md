## 网站搭建初期施工ing......
这是一个学习中的个人网站项目，使用 ASP.NET Core 在本机运行。

## 已完成

- HTML 首页，从后端读取项目列表并显示
- 留言表单，可提交标题和内容
- 后端检查留言标题和内容是否为空
- 留言暂存在内存中，网站重启后会清空

## API 接口

| 方法 | 地址 | 作用 |
| --- | --- | --- |
| GET | `/api/health` | 返回服务状态 |
| GET | `/api/profile` | 返回个人资料 |
| GET | `/api/projects` | 返回项目列表 |
| GET | `/api/messages` | 返回当前运行期间收到的留言 |
| POST | `/api/messages` | 检查并暂存一条留言 |

无效留言返回 `400`，成功接收留言返回 `201`。

## 技术栈

- C#、ASP.NET Core、.NET 10
- HTML、CSS、原生 JavaScript
- HTTP GET、POST 和 JSON

## 本机运行

在项目目录运行：

```powershell
dotnet run
```

然后打开终端显示的 `Now listening on:` 地址。

## 项目状态

目前用于学习和本地验证，数据库与公网部署尚未实现。
