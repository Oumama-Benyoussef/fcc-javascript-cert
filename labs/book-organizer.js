const books = [
  {
    title: "The C Programming Language",
    authorName: "Brian W. Kernighan, Dennis M. Ritchie",
    releaseYear: 1978
  },
  {
    title: "Structure and Interpretation of Computer Programs",
    authorName: "Harold Abelson, Gerald Jay Sussman",
    releaseYear: 1985
  },
  {
    title: "Compilers: Principles, Techniques, and Tools",
    authorName: "Alfred V. Aho, Monica S. Lam, Ravi Sethi, Jeffrey D. Ullman",
    releaseYear: 1986
  }
];

function sortByYear(book1, book2) {
  if (book1.releaseYear < book2.releaseYear) {
    return -1;
  }
  if (book1.releaseYear > book2.releaseYear) {
    return 1;
  }
  return 0;
}

const filteredBooks = books.filter((book) => book.releaseYear <= 1985);

filteredBooks.sort(sortByYear);
 
