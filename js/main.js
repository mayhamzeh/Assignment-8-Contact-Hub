
var addContactBtn = document.querySelector('.addContact')
var contactScreen = document.querySelector('.blur')
var closeBtn = document.querySelector('.close')
var cancelBtn = document.querySelector('.cancel')
var saveContact = document.querySelector('.saveContact')
var noContact = document.querySelector('.displayContact')
var searchInput = document.querySelector('.searchInput')
var favTotal = document.querySelector('.favTotal')
var emTotal = document.querySelector('.emTotal')
var usersTotal = document.querySelector('.users-total')

// Contact Info
var contactPhoto = document.querySelector('#fileInput')
var contactName = document.querySelector('#contactName')
var contactNumber = document.querySelector('#contactNumber')
var contactEmail = document.querySelector('#contactEmail')
var contactAddress = document.querySelector('#contactAddress')
var contactGroup = document.querySelector('#contactGroup')
var contactFav = document.querySelector('#contactFav')
var contactEmg = document.querySelector('#contactEmg')

var myIndex
var isUpdate = false

var contacts = []

if (localStorage.getItem('allContacts') != null) {
    contacts = JSON.parse(localStorage.getItem('allContacts'))
}

displayContact()


// Open Form
addContactBtn.addEventListener('click', function () {

    isUpdate = false

    resetInputs()

    saveContact.innerHTML = 'Add Contact'

    contactScreen.classList.replace('d-none', 'd-block')

})


// Close Form
closeBtn.addEventListener('click', function () {

    contactScreen.classList.replace('d-block', 'd-none')

})

cancelBtn.addEventListener('click', function () {

    contactScreen.classList.replace('d-block', 'd-none')

})


// Check if Contact Already Exists
function checkContactExists() {

    return contacts.some(function (contact, index) {

        return contact.name.trim().toLowerCase() == contactName.value.trim().toLowerCase() &&
            contact.number.trim() == contactNumber.value.trim() &&
            (!isUpdate || index != myIndex)

    })

}


// Check Duplicate When Leaving Phone Input
contactNumber.addEventListener('blur', function () {

    if (contactName.value.trim() == '' || contactNumber.value.trim() == '') {
        return
    }

    if (!validateAllInput(contactName) || !validateAllInput(contactNumber)) {
        return
    }

    if (checkContactExists()) {

        Swal.fire({
            title: "Duplicate Phone Number",
            text: "A contact with this phone number already exists: " + contactNumber.value,
            icon: "error",
            confirmButtonText: "OK"
        })

    }

})


// Add or Update Contact
saveContact.addEventListener('click', function () {

    if (!validateAllInput(contactName) || !validateAllInput(contactNumber)) {
        return
    }

    // Check Duplicate Before Saving
    if (checkContactExists()) {

        Swal.fire({
            title: "Duplicate Phone Number",
            text: "A contact with this phone number already exists: " + contactNumber.value,
            icon: "error",
            confirmButtonText: "OK"
        })

        return
    }

    if (isUpdate == true) {

        updateProduct()

        Swal.fire({
            title: "Updated!",
            text: "Contact has been updated successfully.",
            icon: "success"
        })

    } else {

        addContact()

        Swal.fire({
            title: "Added!",
            text: "Contact has been added successfully.",
            icon: "success"
        })

    }

})


// Add Contact
function addContact() {

    var allContact = {

        photo: contactPhoto.files[0]
            ? `images/${contactPhoto.files[0].name}`
            : 'images/imgPlaceholder.jpg',

        name: contactName.value.trim(),
        number: contactNumber.value.trim(),
        email: contactEmail.value.trim(),
        address: contactAddress.value.trim(),
        group: contactGroup.value,
        favCheck: contactFav.checked,
        emgCheck: contactEmg.checked

    }

    contacts.push(allContact)

    localStorage.setItem('allContacts', JSON.stringify(contacts))

    displayContact(searchInput.value)

    resetInputs()

    contactScreen.classList.replace('d-block', 'd-none')

    isUpdate = false

}


// Reset Inputs
function resetInputs() {

    contactPhoto.value = ''
    contactName.value = ''
    contactNumber.value = ''
    contactEmail.value = ''
    contactAddress.value = ''
    contactGroup.value = ''
    contactFav.checked = false
    contactEmg.checked = false

    contactName.classList.remove('is-invalid')
    contactNumber.classList.remove('is-invalid')

    contactName.nextElementSibling.classList.add('d-none')
    contactNumber.nextElementSibling.classList.add('d-none')

}


// Display Contacts
function displayContact(searchTerm = '') {

    var box = ''
    var displayedCount = 0

    for (var i = 0; i < contacts.length; i++) {

        if (
            !contacts[i].name.toLowerCase().includes(searchTerm.toLowerCase()) &&
            !contacts[i].number.toLowerCase().includes(searchTerm.toLowerCase()) &&
            !(contacts[i].email || '').toLowerCase().includes(searchTerm.toLowerCase())
        ) {
            continue
        }

        displayedCount++

        // Get Initials
        var name = contacts[i].name.trim()

        var nameLetters = name.split(' ')

        var initials = ''

        var count = 0

        for (var j = 0; j < nameLetters.length; j++) {

            if (nameLetters[j] != '') {

                initials += nameLetters[j][0]

                count++

                if (count == 2) {
                    break
                }

            }

        }


        box += `
        <div class="col-6">
            <div class="inner">
                <div class="cards p-3">

                    <div class="card-info d-flex column-gap-3 mb-2">

                        <div class="img position-relative">

                            ${contacts[i].photo && contacts[i].photo != 'images/imgPlaceholder.jpg' ?
                                `<img src="${contacts[i].photo}" class="w-100 h-100">`
                                :
                                `<div class="w-100 h-100 d-flex align-items-center justify-content-center text-white fw-bold">
                                    ${initials.toUpperCase()}
                                </div>`
                            }

                            ${contacts[i].favCheck ? `
                            <div class="position-absolute star-img d-flex align-items-center justify-content-center">
                                <i class="fa fa-star fa-2xs" style="color: white;"></i>
                            </div>` : ''}

                            ${contacts[i].emgCheck ? `
                            <div class="position-absolute heart-img d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-heart-pulse fa-2xs" style="color: white;"></i>
                            </div>` : ''}

                        </div>

                        <div class="nameAndphone align-items-center">

                            <p class="nameInput m-0">${contacts[i].name}</p>

                            <div class="phone-sec d-flex column-gap-2">

                                <div class="phone d-flex justify-content-center align-items-center">
                                    <i class="fa-solid fa-phone fa-2xs" style="color: rgb(0, 142, 255);"></i>
                                </div>

                                <p>${contacts[i].number}</p>

                            </div>

                        </div>

                    </div>

                    ${contacts[i].email ? `
                    <div class="email-sec d-flex align-items-center column-gap-2 mb-2">

                        <div class="email d-flex align-items-center justify-content-center">
                            <i class="fa-solid fa-envelope fa-2xs" style="color: #7c1fff;"></i>
                        </div>

                        <p class="m-0">${contacts[i].email}</p>

                    </div>
                    ` : ''}

                    ${contacts[i].address ? `
                    <div class="email-sec d-flex align-items-center column-gap-2 mb-3">

                        <div class="location d-flex align-items-center justify-content-center">
                            <i class="fa-solid fa-location-dot fa-2xs" style="color: #009966;"></i>
                        </div>

                        <p class="m-0">${contacts[i].address}</p>

                    </div>
                    ` : ''}

                    <div class="info d-flex align-items-center column-gap-2">

                        ${contacts[i].group ? `
                        <p class="m-0 select py-1 px-2">${contacts[i].group}</p>
                        ` : ''}

                        ${contacts[i].emgCheck ? `
                        <p class="m-0 emrg py-1 px-2">
                            <i class="fa-solid fa-heart-pulse fa-2xs" style="color: #eb0040;"></i>
                            Emergency
                        </p>
                        ` : ''}

                    </div>

                    <div class="iconSummary mt-3 d-flex justify-content-between align-items-center">

                        <div class="contactIcon d-flex align-items-center column-gap-2">

                            ${contacts[i].address ? `
                            <div class="location-icon cursor d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-location-dot fa-sm" style="color: #009966;"></i>
                            </div>
                            ` : ''}

                            ${contacts[i].email ? `
                            <div class="icon cursor d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-envelope fa-sm" style="color: #7c1fff;"></i>
                            </div>
                            ` : ''}

                        </div>

                        <div class="otherIcon d-flex align-items-center column-gap-3">

                            ${contacts[i].favCheck ? `
                            <div onclick="contacts[${i}].favCheck = false; localStorage.setItem('allContacts', JSON.stringify(contacts)); displayContact(searchInput.value)" class="star-icon cursor d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-star fa-sm" style="color: rgb(255, 212, 59);"></i>
                            </div>
                            ` : `
                            <div onclick="contacts[${i}].favCheck = true; localStorage.setItem('allContacts', JSON.stringify(contacts)); displayContact(searchInput.value)" class="notChecked cursor d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-star fa-sm"></i>
                            </div>
                            `}

                            ${contacts[i].emgCheck ? `
                            <div onclick="contacts[${i}].emgCheck = false; localStorage.setItem('allContacts', JSON.stringify(contacts)); displayContact(searchInput.value)" class="heart-icon cursor d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-heart-pulse fa-sm"></i>
                            </div>
                            ` : `
                            <div onclick="contacts[${i}].emgCheck = true; localStorage.setItem('allContacts', JSON.stringify(contacts)); displayContact(searchInput.value)" class="notEmg cursor d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-heart-pulse fa-sm"></i>
                            </div>
                            `}

                            <div onclick="setFormForUpdate(${i})"
                                class="pen-icon cursor d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-pen fa-sm"></i>
                            </div>

                            <div onclick="deleteProduct(${i})"
                                class="delete-icon cursor d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-trash fa-sm"></i>
                            </div>

                        </div>

                    </div>

                </div>
            </div>
        </div>
        `

    }

    document.querySelector('.cardContact').innerHTML = box

    if (displayedCount == 0) {

        noContact.classList.remove('d-none')

    } else {

        noContact.classList.add('d-none')

    }

    // Update Favorites and Emergency
    isFavChecked()
    isEmgChecked()
    totalusers()

}


// Delete Contact
function deleteProduct(index) {

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to undo this action!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "Cancel"
    }).then(function (result) {

        if (result.isConfirmed) {

            contacts.splice(index, 1)

            localStorage.setItem('allContacts', JSON.stringify(contacts))

            displayContact(searchInput.value)

            Swal.fire({
                title: "Deleted!",
                text: "Contact has been deleted successfully.",
                icon: "success"
            })

        }

    })

}


// Set Form For Update
function setFormForUpdate(index) {

    myIndex = index

    isUpdate = true

    contactName.value = contacts[index].name

    contactPhoto.value = ''

    contactNumber.value = contacts[index].number

    contactEmail.value = contacts[index].email

    contactAddress.value = contacts[index].address

    contactGroup.value = contacts[index].group

    contactFav.checked = contacts[index].favCheck

    contactEmg.checked = contacts[index].emgCheck

    saveContact.innerHTML = 'Update Contact'

    contactScreen.classList.remove('d-none')

    contactScreen.classList.add('d-block')

}


// Update Contact
function updateProduct() {

    var updatedContact = {

        photo: contactPhoto.files[0]
            ? `images/${contactPhoto.files[0].name}`
            : contacts[myIndex].photo,

        name: contactName.value.trim(),
        number: contactNumber.value.trim(),
        email: contactEmail.value.trim(),
        address: contactAddress.value.trim(),
        group: contactGroup.value,
        favCheck: contactFav.checked,
        emgCheck: contactEmg.checked

    }

    contacts.splice(myIndex, 1, updatedContact)

    localStorage.setItem('allContacts', JSON.stringify(contacts))

    displayContact(searchInput.value)

    resetInputs()

    contactScreen.classList.replace('d-block', 'd-none')

    isUpdate = false

    saveContact.innerHTML = 'Add Contact'

}


// Search Contact
searchInput.addEventListener('input', function () {

    displayContact(searchInput.value)

})


// Validation
function validateAllInput(elem) {

    var value = elem.value.trim()

    var regex = {

        contactName: /^[a-zA-Z ]{3,50}$/,

        contactNumber: /^01[0125][0-9]{8}$/

    }

    var warning = elem.nextElementSibling

    if (regex[elem.id].test(value)) {

        elem.classList.remove('is-invalid')

        warning.classList.add('d-none')

        return true

    } else {

        elem.classList.add('is-invalid')

        warning.classList.remove('d-none')

        return false

    }

}


// Favorites
function isFavChecked() {

    var favCheck = ''

    var count = 0

    for (var i = 0; i < contacts.length; i++) {

        if (contacts[i].favCheck == true) {

            // Get Initials
            var nameLetters = contacts[i].name.trim().split(' ')

            var initials = ''

            for (var j = 0; j < nameLetters.length; j++) {

                if (nameLetters[j] != '') {

                    initials += nameLetters[j][0]

                    if (initials.length == 2) {
                        break
                    }

                }

            }

            favCheck += `
                <div class="favourite-content d-flex justify-content-between align-items-center p-3 mb-2">

                    <div class="inf d-flex align-items-center column-gap-2">

                        <div class="img-fav">

                            ${contacts[i].photo && contacts[i].photo != 'images/imgPlaceholder.jpg' ?
                                `<img src="${contacts[i].photo}" class="w-100 h-100">`
                                :
                                `<div class="w-100 h-100 d-flex align-items-center justify-content-center text-white fw-bold">
                                    ${initials.toUpperCase()}
                                </div>`
                            }

                        </div>

                        <div class="fav-info">

                            <p class="fav-p1 m-0">${contacts[i].name}</p>

                            <p class="fav-p2 m-0">${contacts[i].number}</p>

                        </div>

                    </div>

                    <div class="phone-icon cursor d-flex align-items-center justify-content-center">
                        <i class="fa-solid fa-phone fa-sm"></i>
                    </div>

                </div>
            `

            count++

        }

    }

    favTotal.innerHTML = count

    // First section = Favorites
    var favoriteSection = document.querySelectorAll('.fav')[0]

    favoriteSection.querySelector('.favorite').innerHTML = favCheck

    if (count == 0) {

        favoriteSection.querySelector('.noFav').classList.remove('d-none')

        favoriteSection.querySelector('.favorite').classList.add('d-none')

    } else {

        favoriteSection.querySelector('.noFav').classList.add('d-none')

        favoriteSection.querySelector('.favorite').classList.remove('d-none')

    }

}


// Emergency
function isEmgChecked() {

    var emgChecked = ''

    var count = 0

    for (var i = 0; i < contacts.length; i++) {

        if (contacts[i].emgCheck == true) {

            // Get Initials
            var nameLetters = contacts[i].name.trim().split(' ')

            var initials = ''

            for (var j = 0; j < nameLetters.length; j++) {

                if (nameLetters[j] != '') {

                    initials += nameLetters[j][0]

                    if (initials.length == 2) {
                        break
                    }

                }

            }

            emgChecked += `
                <div class="emergency d-flex justify-content-between align-items-center p-3 mb-2">

                    <div class="inf d-flex align-items-center column-gap-2">

                        <div class="img-fav">

                            ${contacts[i].photo && contacts[i].photo != 'images/imgPlaceholder.jpg' ?
                                `<img src="${contacts[i].photo}" class="w-100 h-100">`
                                :
                                `<div class="w-100 h-100 d-flex align-items-center justify-content-center text-white fw-bold">
                                    ${initials.toUpperCase()}
                                </div>`
                            }

                        </div>

                        <div class="fav-info">

                            <p class="fav-p1 m-0">${contacts[i].name}</p>

                            <p class="fav-p2 m-0">${contacts[i].number}</p>

                        </div>

                    </div>

                    <div class="phone-iconEmg cursor d-flex align-items-center justify-content-center">
                        <i class="fa-solid fa-phone fa-sm"></i>
                    </div>

                </div>
            `

            count++

        }

    }

    emTotal.innerHTML = count

    // Second section = Emergency
    var emergencySection = document.querySelectorAll('.fav')[1]

    emergencySection.querySelector('.favorite').innerHTML = emgChecked

    if (count == 0) {

        emergencySection.querySelector('.noFav').classList.remove('d-none')

        emergencySection.querySelector('.favorite').classList.add('d-none')

    } else {

        emergencySection.querySelector('.noFav').classList.add('d-none')

        emergencySection.querySelector('.favorite').classList.remove('d-none')

    }

}


// Total Users
function totalusers() {

    var count = 0

    for (var i = 0; i < contacts.length; i++) {
        count++
    }

    usersTotal.innerHTML = count

}
