var arr = JSON.parse(localStorage.getItem("arr")) || []
var k = 0
showList()

//add karwane wala function
function addList() {
    var Input = document.getElementById("todo-input")
    var addBTN = document.getElementById("add-btn")
    if (Input.value === "") {
        alert("Please Add Something")
        return
    }
    arr.push(Input.value)
    localStorage.setItem("arr", JSON.stringify(arr))
    Input.value = ""
    showList()


    // console.log(arr)
}

//jo add kia he use list me show karane wala function
function showList() {
    var ul = document.getElementById("list")
    ul.innerHTML = ""
    for (let i = 0; i < arr.length; i++) {
        ul.innerHTML += `<li> ${arr[i]} <div class="btn"><button onclick="editList(${i})"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
</svg>
</button> <button onclick="deleteList(${i})"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
</svg>
</button></div></li>`
    }
}
// add list ko delete karane wala function
function deleteList(index) {
    arr.splice(index, 1)
    localStorage.setItem("arr", JSON.stringify(arr))
    showList()
}
// add hoe list ko edit krne k lie
function editList(index) {
    var Input = document.getElementById("todo-input")
    var editInput = document.getElementById("edit-input")
    var updateBTN = document.getElementById("update-btn")
    var addBTN = document.getElementById("add-btn")
    editInput.style.display = "inline-block"
    updateBTN.style.display = "inline-block"
    Input.style.display = "none"
    addBTN.style.display = "none"
    editInput.value = arr[index]
    k = index
}
//edit ki hui input ko list me show karwana
function updateList() {
    var editInput = document.getElementById("edit-input")
    var Input = document.getElementById("todo-input")
    var updateBTN = document.getElementById("update-btn")
    var addBTN = document.getElementById("add-btn")
    editInput.style.display = "none"
    Input.style.display = "inline-block"
    updateBTN.style.display = "none"
    addBTN.style.display = "inline-block"
    if (editInput.value === "") {
        alert("Please Update Somethings")
        return
    }
    arr[k] = editInput.value
    localStorage.setItem("arr", JSON.stringify(arr))
    editInput.value = ""

    showList()
}