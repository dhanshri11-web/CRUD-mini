const bookmodel = require('../modal/bookmodal')

const getbookdata = async (req, res) => {
    try {
        const booksdetail = bookmodel.find()
        const data = await (booksdetail)
        res.send(data).status(200)
    } catch (error) {
        res.send(error).status(400)
    }
}

// const getBookById = async (req, res) => {
//     try {
        
//         const book = await bookmodel.findById(req.params.id);
//         if (!book) {
//             return res.status(404).send({ message: 'Book not found' });
//         }
//         res.status(200).json(book);
//     } catch (error) {
//         res.status(400).send(error);
//     }
// };

const postbooks=async(req,res)=>
{
    const {bookname,author,price,category,img}=req.body

    try {
        const chkbook=await bookmodel.findOne({bookname})
        if(chkbook){
            res.send("Book is already exist");
        }

        const newbook=new bookmodel({bookname,author,price,category,img});
        await newbook.save();
        res.send(newbook)
    } catch (error) {
        
    }
}

module.exports = { getbookdata, postbooks };