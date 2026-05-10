const buttonFilter = document.getElementById('button-filter');
const formFilter = document.getElementById('form-filter');

buttonFilter.onclick = () => {
  const styleForm = window.getComputedStyle(formFilter);
  const displayFormFilter = styleForm.getPropertyValue('display');
  const isDisplayNone = displayFormFilter === 'none';

  if (isDisplayNone) {
    formFilter.style.display = 'block';
    buttonFilter.setAttribute('class', 'button-error');
    buttonFilter.innerHTML = 'Clear';
  } else {
    location.reload();
  }
};

const modal = document.getElementById('modal');
const addBook = document.getElementById('button-add');
const closeModal = document.getElementById('close-modal');

addBook.onclick = () => {
  modal.style.display = 'flex';
};

closeModal.onclick = () => {
  modal.style.display = 'none';
};

window.onclick = (event) => {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
};
