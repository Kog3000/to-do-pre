const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

const items = loadTasks()

items.forEach(item => {
	const clone = createItem(item)
	listElement.append(clone)
})

function loadTasks() {
	const tasks = localStorage.getItem('toDoList')

	if (tasks) {
		return JSON.parse(tasks)
	}
	return []
}

function createItem(item) {
	const template = document.getElementById("to-do__item-template");
	const clone = template.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

	textElement.textContent = item

	deleteButton.addEventListener('click', function(evt) {
		const element = evt.target.closest('.to-do__item')
		element.remove()

		const items = getTasksFromDOM()
		saveTasks(items)
	})

	duplicateButton.addEventListener('click', function() {
		const itemName = textElement.textContent
		const newItem = createItem(itemName)
		
		listElement.prepend(newItem)

		const items = getTasksFromDOM()
		saveTasks(items)
	})

	editButton.addEventListener('click', function() {
		textElement.setAttribute('contenteditable', 'true')
		textElement.focus()
	})

	textElement.addEventListener('blur', function() {
		textElement.setAttribute('contenteditable', 'false')

		const items = getTasksFromDOM()
		saveTasks(items)
	})

	return clone
}

function getTasksFromDOM() {
	const itemsNamesElements = document.querySelectorAll('.to-do__item-text')
	const tasks = []

	itemsNamesElements.forEach(item => {
		tasks.push(item.textContent)
	})

	return tasks
}

function saveTasks(tasks) {
	localStorage.setItem('toDoList', JSON.stringify(tasks))
}

formElement.addEventListener('submit', function(evt) {
	evt.preventDefault()
	
	const inputText = inputElement.value
	const newClone = createItem(inputText)
	inputElement.value = ''

	listElement.prepend(newClone)

	const items = getTasksFromDOM()
	saveTasks(items)
})