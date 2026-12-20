const projectList = document.querySelector("#project-list");

// 注意，所谓projectList找到的是网页元素的引用，人话就是A书的位置不是固定的，projectList指的是【A书的位置】这个概念，概念意味着这是一个可以随时找到A书的指针，A书的位置可能会变动，但projectList这个指针始终指向A书的位置

async function loadProjects() {
    const response = await fetch("/api/projects");
    const projects = await response.json();
    // async是定义这个函数是异步的，异步的意思是这个函数里有些动作需要等待服务器的回复才能继续往下执行。简单来说就是允许函数里使用await还表示调用这个函数会得到一个Promise对象（将来会有结果的对象）

    // await是等待的意思，就是告诉浏览器“我需要等待这个动作完成后才能继续往下执行”，本质等待异步操作给结果

    projectList.innerHTML = "";

    for (const project of projects) {
        const item = document.createElement("li");
        item.textContent = project.name;
        projectList.appendChild(item);
    }

    // appendChild就是把一个网页元素放到另一个网页元素里面的意思，item是当前循环到的li元素，projectList是A书的位置，所以projectList.appendChild(item)就是把当前循环到的li元素放到A书里面
}

loadProjects();

// loadProjects()就是调用前面定义的 loadProjects 函数，让里面的步骤开始执行的意思

const messageForm = document.querySelector("#message-form");
const titleInput = document.querySelector("#message-title");
const contentInput = document.querySelector("#message-content");
const messageStatus = document.querySelector("#message-status");

messageForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const response = await fetch("/api/messages", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: titleInput.value,
            content: contentInput.value
        })
    });

    if (!response.ok) {
        messageStatus.textContent = "提交失败，请检查标题和内容";
        return;
    }

    messageStatus.textContent = "留言已提交";
    messageForm.reset();
});