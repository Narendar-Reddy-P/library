const myLibrary=[];

class Book {
   constructor(title, author) {
      // the constructor
      this.title = title;
      this.author = author;
   }
}

function loadBooks(){
   for(let book of myLibrary){
      let item=document.createElement("div");
      item.setAttribute("class","book");
      let author=document.createElement("div");
      let title=document.createElement("div");
      author.textContent=book.author;
      title.textContent=book.title;
      author.setAttribute("class","bookAuthor");
      title.setAttribute("class","bookTitle");
      item.appendChild(title);
      item.appendChild(author);
      rack.insertBefore(item,addBook);
   }
}

function addBookToLibrary(){
   //take params , create book then store it in the array
   let book=new Book(title.value,author.value);
   myLibrary.push(book);
   loadBooks();
   dialog.close();
}

let rack=document.querySelector(".rack");
let addBook=document.querySelector(".addBook");
let dialog=document.querySelector("dialog");
let closeButton=document.querySelector(".cancel");
let add=document.querySelector(".add");
let title=document.querySelector("#title");
let author=document.querySelector("#author");

addBook.addEventListener("click",()=>{
   dialog.showModal();
});

closeButton.addEventListener("click",()=>{
   dialog.close();
});

add.addEventListener("click",()=>{
   addBookToLibrary();
});




