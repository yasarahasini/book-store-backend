const Book = require("./book.model");

const postABook = async (req, res) => {
  // Your logic goes here
 try {
    const newBook = await Book({...req.body});
    await newBook.save();
    res.status(200).send({message:"Book posted successfully", book: newBook})
 } catch (error) {
    console.log("Error creating book",error);
     res.status(500).send({message:"Failed to create book"})
 }
}
//get all books
const getAllBooks = async (req,res)=>{
    try {
        const books = await Book.find().sort({createdAt:-1});
         res.status(200).send(books)
    } catch (error) {
        console.log("Error feching books",error);
     res.status(500).send({message:"Failed to fetch books"})
    }

}

const getSingleBook = async (req,res)=>{
     try {
       const {id} = req.params;
       const book = await Book.findById(id);
       if(!book){
         res.status(404).send({message:"Book not Found!"})
       }
         res.status(200).send(book)
    } catch (error) {
        console.log("Error feching book",error);
     res.status(500).send({message:"Failed to fetch book"})
    }


}

//update book data
const UpdateBook = async (req,res)=>{
try {
    const{id} = req.params;
    const UpdateBook = await Book.findByIdAndUpdate(id, req.body, {new:true});
    if(!UpdateBook){
          res.status(404).send({message:"Book is not Found!"})
    }
    res.status(200).send({
message:"Book updated successfully!",
book : UpdateBook

    })
} catch (error) {
      console.log("Error feching book",error);
     res.status(500).send({message:"Failed to update a book"})
}
}


const deleteABook = async (req,res) =>{

    try {
        const{id} = req.params;
        const deleteABook = await Book.findByIdAndDelete(id);
         if(!deleteABook){
          res.status(404).send({message:"Book is not Found!"})
    }
res.status(200).send({
message:"Book deleted successfully!",
book : deleteABook
})

    } catch (error) {
         console.log("Error deleting a book",error);
     res.status(500).send({message:"Failed to deleted a book"})
    }
};
module.exports = {
    postABook,
    getAllBooks,
    getSingleBook,
    UpdateBook,
    deleteABook
}