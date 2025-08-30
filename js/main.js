var bookmarkNameInput = document.getElementById("bookmarkName");
var bookmarkURLInput = document.getElementById("bookmarkURL");
var bookmarkList = JSON.parse(localStorage.getItem("bookmarkList")) || [];
var overlay = document.getElementById("overlay");
var closeBtn = document.getElementById("closeBtn");

display();

// ADD
function addLink() {
  if (validName() && validURL()) {
    var site = { name: bookmarkNameInput.value, url: bookmarkURLInput.value };
    bookmarkList.push(site);
    localStorage.setItem("bookmarkList", JSON.stringify(bookmarkList));
    display();
    clear();
    Swal.fire({
      position: "top-center",
      icon: "success",
      title: "Your Site has been saved",
      showConfirmButton: false,
      timer: 1500,
    });
  } else {
    validBox();
  }
}

// Clear
function clear() {
  bookmarkNameInput.value = "";
  bookmarkURLInput.value = "";
  [bookmarkNameInput, bookmarkURLInput].forEach((input) => {
    input.classList.remove("is-valid", "is-invalid");
  });
}

// Display
function display() {
  var box = "";
  for (var i = 0; i < bookmarkList.length; i++) {
    box += `
          <tr>
            <td>${i + 1}</td>
            <td>${bookmarkList[i].name}</td>
            <td><a href="${
              bookmarkList[i].url
            }" target="_blank" class="btn btn-visit"><i class="fa-solid fa-eye"></i> Visit</a></td>
            <td><button onclick="deleteProduct(${i})" class="btn-delete btn"><i class="fa-solid fa-trash"></i> Delete</button></td>
          </tr>`;
  }
  document.getElementById("tableContent").innerHTML = box;
}

// Delete
function deleteProduct(index) {
  bookmarkList.splice(index, 1);
  localStorage.setItem("bookmarkList", JSON.stringify(bookmarkList));
  display();
}

// Validation URL
function validURL() {
  var regex = /^(https?:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/;
  if (regex.test(bookmarkURLInput.value)) {
    bookmarkURLInput.classList.remove("is-invalid");
    bookmarkURLInput.classList.add("is-valid");
    return true;
  } else {
    bookmarkURLInput.classList.remove("is-valid");
    bookmarkURLInput.classList.add("is-invalid");

    return false;
  }
}

// Validation Name
function validName() {
  var regex = /^[\u0600-\u06FFa-zA-Z\s]{3,}$/;
  if (regex.test(bookmarkNameInput.value)) {
    bookmarkNameInput.classList.remove("is-invalid");
    bookmarkNameInput.classList.add("is-valid");
    return true;
  } else {
    if (bookmarkNameInput.value.length > 0) {
      bookmarkNameInput.classList.remove("is-valid");
      bookmarkNameInput.classList.add("is-invalid");
    }
    return false;
  }
}

// Show validation box
function validBox() {
  overlay.style.display = "flex";
}

// Close validation box
closeBtn.onclick = function () {
  overlay.style.display = "none";
};
