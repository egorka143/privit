let userIdCounter = 0;


const userNameInput = document.getElementById('user-name');
const addUserButton = document.getElementById('add-user');
const userList = document.getElementById('user-list');
const filterAllButton = document.getElementById('filter-all');
const filterSelectedButton = document.getElementById('filter-selected');

init();

function init() {

    updateEmptyHint();
    

    addUserButton.addEventListener('click', handleAddUser);
    userNameInput.addEventListener('keydown', handleInputKeydown);
    userList.addEventListener('click', handleUserListClick);
    filterAllButton.addEventListener('click', handleFilterAll);
    filterSelectedButton.addEventListener('click', handleFilterSelected);
}



function addUser(name) {
    if (!name.trim()) return;
    
    const id = `user-${userIdCounter++}`;
    const userItem = createUserElement(id, name);
    userList.appendChild(userItem);
    
    updateEmptyHint();
    userNameInput.value = '';
    userNameInput.focus();
}

function removeUser(id) {
    const userElement = document.querySelector(`[data-id="${id}"]`);
    if (userElement) {
        userElement.remove();
        updateEmptyHint();
    }
}

function editUser(id, newName) {
    const userElement = document.querySelector(`[data-id="${id}"]`);
    if (userElement) {
        const userNameSpan = userElement.querySelector('.user-name');
        if (userNameSpan) {
            userNameSpan.textContent = newName;
        }
    }
}

function toggleSelect(id) {
    const userElement = document.querySelector(`[data-id="${id}"]`);
    if (userElement) {
        userElement.classList.toggle('selected');
    }
}

function filterUsers(mode) {
    const userItems = userList.querySelectorAll('.user-item');
    
    userItems.forEach(item => {
        if (mode === 'all') {
            item.style.display = '';
        } else if (mode === 'selected') {
            if (item.classList.contains('selected')) {
                item.style.display = '';
            } else {
                item.style.display = 'none';
            }
        }
    });
}



function createUserElement(id, name) {
    const li = document.createElement('li');
    li.className = 'user-item';
    li.dataset.id = id;
    
    li.innerHTML = `
        <div class="user-left">
            <span class="user-name">${name}</span>
        </div>
        <div class="user-actions">
            <button type="button" class="btn-edit">Редактировать</button>
            <button type="button" class="btn-delete">Удалить</button>
        </div>
    `;
    
    return li;
}

function updateEmptyHint() {
    const hasUsers = userList.children.length > 0;
    const emptyHintExists = document.querySelector('.empty-hint');
    
    if (hasUsers) {
        if (emptyHintExists) {
            emptyHintExists.remove();
        }
    } else {
        if (!emptyHintExists) {
            const emptyHint = document.createElement('p');
            emptyHint.className = 'empty-hint';
            emptyHint.textContent = 'Список пуст. Добавьте первого пользователя.';
            userList.parentNode.insertBefore(emptyHint, userList.nextSibling);
        }
    }
}

function startEditUser(id) {
    const userElement = document.querySelector(`[data-id="${id}"]`);
    if (!userElement) return;
    
    const userNameSpan = userElement.querySelector('.user-name');
    const originalName = userNameSpan.textContent;
    

    userNameSpan.contentEditable = true;
    userNameSpan.focus();
    

    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(userNameSpan);
    selection.removeAllRanges();
    selection.addRange(range);
    
    const finishEdit = () => {
        const newName = userNameSpan.textContent.trim();
        userNameSpan.contentEditable = false;
        
        if (newName && newName !== originalName) {
            editUser(id, newName);
        } else {
            userNameSpan.textContent = originalName;
        }

        userNameSpan.removeEventListener('blur', finishEdit);
        userNameSpan.removeEventListener('keydown', handleKeydown);
    };
    
    const handleKeydown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            finishEdit();
        } else if (e.key === 'Escape') {
            e.preventDefault();
            userNameSpan.textContent = originalName;
            userNameSpan.contentEditable = false;
            

            userNameSpan.removeEventListener('blur', finishEdit);
            userNameSpan.removeEventListener('keydown', handleKeydown);
        }
    };
    
    userNameSpan.addEventListener('blur', finishEdit);
    userNameSpan.addEventListener('keydown', handleKeydown);
}



function handleAddUser() {
    const name = userNameInput.value.trim();
    addUser(name);
}

function handleInputKeydown(e) {
    if (e.key === 'Enter') {
        handleAddUser();
    }
}

function handleUserListClick(e) {
    const target = e.target;
    const userItem = target.closest('.user-item');
    
    if (!userItem) return;
    
    const userId = userItem.dataset.id;
    
    if (target.classList.contains('btn-delete')) {
        e.stopPropagation();
        removeUser(userId);
        return;
    }
    
    if (target.classList.contains('btn-edit')) {
        e.stopPropagation();
        startEditUser(userId);
        return;
    }
    

    if (!target.closest('button')) {
        toggleSelect(userId);
    }
}

function handleFilterAll() {
    filterUsers('all');
    filterAllButton.classList.add('active');
    filterSelectedButton.classList.remove('active');
}

function handleFilterSelected() {
    filterUsers('selected');
    filterSelectedButton.classList.add('active');
    filterAllButton.classList.remove('active');
}