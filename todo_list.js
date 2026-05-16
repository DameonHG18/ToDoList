"use strict";

const getElement = selector => document.querySelector(selector);

const usersUrl = "https://jsonplaceholder.typicode.com/users";
const todosUrl = "https://jsonplaceholder.typicode.com/todos/?userId=";

const loadUsers = async () => {
    const response = await fetch(usersUrl);
    const users = await response.json();

    const usersSelect = getElement("#users");
    usersSelect.innerHTML = "";

    for (let user of users) {
        const option = document.createElement("option");
        option.value = user.id;
        option.textContent = user.name;
        usersSelect.appendChild(option);
    }
};

const loadTodos = async userId => {
    const response = await fetch(todosUrl + userId);
    const todos = await response.json();

    const tbody = getElement("#list tbody");
    tbody.innerHTML = "";

    for (let todo of todos) {
        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = todo.title;

        const completedCell = document.createElement("td");
        completedCell.textContent = todo.completed ? "Yes" : "No";

        row.appendChild(titleCell);
        row.appendChild(completedCell);

        tbody.appendChild(row);
    }
};

document.addEventListener("DOMContentLoaded", async () => {
    //load <select> element
    await loadUsers();

    //display to-do items for first user in <select> element
    const usersSelect = getElement("#users");
    await loadTodos(usersSelect.value);

    //event handler for <select> change event
    usersSelect.addEventListener("change", async () => {
        await loadTodos(usersSelect.value);
    });
});