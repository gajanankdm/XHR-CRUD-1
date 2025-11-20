const cl = console.log;

const postform = document.getElementById("postform")
const postcontsiner = document.getElementById("postcontsiner");
const title = document.getElementById("title")
const content = document.getElementById("content")
const userid = document.getElementById("userid")
const adbtn = document.getElementById("adbtn")
const uptbtn = document.getElementById("uptbtn");



function snackBar(title, icon) {
    swal.fire({
        title,
        icon,
        timer: 2500
    })
}

let BASE_URL = `https://jsonplaceholder.typicode.com`;

let POST_URL = `${BASE_URL}/posts`;



function fetchallpost() {

    let xhr = new XMLHttpRequest();

    xhr.open("GET", POST_URL);

    xhr.onload = function () {
        if (xhr.status === 200) {

            let data = JSON.parse(xhr.response)
            // cl(data)
            templating(data)
        }
    }

    xhr.send(null)


}
fetchallpost()




function templating(arr) {
    let result = arr.map(post => {
        return ` <div class="card mb-3 shadow rounded" id=${post.id}>
                <div class="card-header">
                    <h3 class="m-0">${post.title}</h3>
                </div>
                <div class="card-body">
                    <p class="m-0">${post.body}</p>
                </div>
                <div class="card-footer d-flex justify-content-between">
                   <div class="btn btn-sm btn-outline-primary"onclick="oneditpost(this)">EDIT</div>
                   <div class="btn btn-sm btn-outline-danger" onclick="onremovepost(this)">REMOVE</div>
                </div>
            </div>`
    }).join('');
    postcontsiner.innerHTML = result

}



function onsubmitpost(eve) {
    eve.preventDefault();

    let obj = {
        title: title.value,
        content: content.value,
        userid: userid.value
    }
    cl(obj)

    postform.reset()


    let xhr = new XMLHttpRequest()

    xhr.open("POST", POST_URL);

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            let res = JSON.parse(xhr.response);
            let card = document.createElement("div");
            card.id = res.id;
            card.className = "card mb-3 shadow rounded "
            card.innerHTML = `<div class="card-header">
                    <h3 class="m-0">${obj.title}</h3>
                </div>
                <div class="card-body">
                    <p class="m-0">${obj.content}</p>
                </div>
                <div class="card-footer d-flex justify-content-between">
                   <div class="btn btn-sm btn-outline-primary" onclick="oneditpost(this)">EDIT</div>
                   <div class="btn btn-sm btn-outline-danger" onclick="onremovepost(this)">REMOVE</div>
                </div>`
            postcontsiner.append(card)

            snackBar("post created successfully!!!", "success")
        } else {
            snackBar("something went wrong!!!", "error")
        }

    }

    xhr.send(JSON.stringify(obj))

}



function onremovepost(eve) {

    let REMOVEID = eve.closest(".card").id;

    let REMOVE_URL = `${POST_URL}/${REMOVEID}}`;

    let xhr = new XMLHttpRequest()

    xhr.open("DELETE", REMOVE_URL);

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            let res = JSON.parse(xhr.response)

            eve.closest(".card").remove()

            snackBar(`id number ${REMOVEID} is removed`, "success")
        } else {
            snackBar(`someting went wrong !!!`, "error")
        }
    }


    xhr.send(null)


}


function oneditpost(eve) {

    let EDITEDID = eve.closest(".card").id;
    cl(EDITEDID)
    // STORE EDITED ID IN LOCAL STORE
    localStorage.setItem('EDITEDID', EDITEDID)

    let EDIT_URL = `${POST_URL}/${EDITEDID}`

    let xhr = new XMLHttpRequest();


    xhr.open("GET", EDIT_URL);

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            let res = JSON.parse(xhr.response)

            title.value = res.title;
            content.value = res.body;
            userid.value = res.userId;

            adbtn.classList.add("d-none");
            uptbtn.classList.remove("d-none");


        } else {
            snackBar("something went wrong !!", "error")
        }
    }

    xhr.send(null)

}


function onupdatepost() {
    // GET ID LOCAL STORAGE
    let UPDAETE_ID = localStorage.getItem("EDITEDID")

    let UPDAETE_URL = `${POST_URL}/${UPDAETE_ID}`

    let updobj = {
        title: title.value,
        body: content.value,
        userid: userid.value
    }


    let xhr = new XMLHttpRequest();

    xhr.open("PUT", UPDAETE_URL);

    xhr.send(JSON.stringify(updobj))

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            let res = JSON.parse(xhr.response)


          let card = document.getElementById(UPDAETE_ID);

          card.innerHTML=`<div class="card mb-3 shadow rounded" id=${updobj.id}>
                <div class="card-header">
                    <h3 class="m-0">${updobj.title}</h3>
                </div>
                <div class="card-body">
                    <p class="m-0">${updobj.body}</p>
                </div>
                <div class="card-footer d-flex justify-content-between">
                   <div class="btn btn-sm btn-outline-primary"onclick="oneditpost(this)">EDIT</div>
                   <div class="btn btn-sm btn-outline-danger" onclick="onremovepost(this)">REMOVE</div>
                </div>
            </div>`

            postform.reset()

            adbtn.classList.remove("d-none");
            uptbtn.classList.add("d-none")
        //   card.querySelector(".card-header h3").innerHTML = updobj.titte;
        //   card.querySelector(".card-body p ").innerHTML=updobj.body;

        snackBar("data is updated successfully","success")

        } else {
    snackBar("somethin went wrong","error")
        }
    }

}




uptbtn.addEventListener("click", onupdatepost)
postform.addEventListener("submit", onsubmitpost)