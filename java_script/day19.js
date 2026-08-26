const form = document.querySelector('form');
const alltasks = document.querySelector('#alltaask');
const input = document.querySelector('input');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const text = input.value.trim();


    if (text =="")
        return;

    const parent = document.createElement('div');

    const task = document.createElement('span'); 

    task.textContent = text;

    const deletebtn = document.createElement('button');
    deletebtn.textContent = "Delete";
     deletebtn.style.marginLeft = "10px";
    donebtn = document.createElement('button');
    donebtn.style.marginLeft = "10px";
    donebtn.textContent = "Done";

    parent.appendChild(task);
    parent.appendChild(donebtn);
    parent.appendChild(deletebtn);

    alltasks.appendChild(parent);

    deletebtn.addEventListener('click', () => {
        parent.remove();
    });

    donebtn.addEventListener('click', () => {
        task.style.textDecoration = "line-through";
        task.style.color = "red";
    });

    form.reset();
});