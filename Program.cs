var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
var messages = new List<Message>();

string userName = "哈基米";
string userGoal = "学会幻影哈气术";

app.UseDefaultFiles();
app.UseStaticFiles();

string[] anythings =
{
    "命苦",
    "好命苦",
    "疑似失去所有的力气和手段"
};

// app.MapGet("/", () => "咕咕嘎嘎!");
app.MapGet("/api/health", () => new { status = "ok" });
app.MapGet("/api/profile", () => new { name = userName, goal = userGoal });
app.MapGet("/api/projects", () => new[]
{
    new { name = anythings[0] },
    new { name = anythings[1] },
    new { name = anythings[2] }
});

app.MapGet("/api/messages", () => messages);

app.MapPost("/api/messages", (Message message) =>
{
    if (string.IsNullOrWhiteSpace(message.Title) ||
        string.IsNullOrWhiteSpace(message.Content))
    {
        return Results.BadRequest(new { error = "标题和内容都不能为空" });
    }

    messages.Add(message);
    return Results.Created("/api/messages", message);
});

app.Run();

public record Message(string Title, string Content);
