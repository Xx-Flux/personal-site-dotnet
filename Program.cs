var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

string userName = "哈基米";
string userGoal = "学会幻影哈气术";

app.UseDefaultFiles();
app.UseStaticFiles();

string[] anythings =
{
    "企鹅",
    "曼波",
    "达芬奇"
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

app.Run();
