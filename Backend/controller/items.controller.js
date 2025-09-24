import { Item } from "../model/items.model.js";


// const addItem = async (req, res) => {
//     try {
//         const { name, image, discription, price } = req.body;
// console.log(name);

//         if (!name && !image && !discription && !price) {
//             return res.json({
//                 message: "Enter all Information"
//             })
//         }

//         const newItem = new Item({
//             name: name,
//             image: image,
//             discription: discription,
//             price: price
//         });

//         newItem.save();

//         return res.json({
//             success: true,
//             message: "Item Successfully Added",
//         })

//     } catch (error) {
//         return res.json({
//             success: false,
//             message: "Something went wrong",
//         })
//         console.log(error);

//     }
// }
const addItem = async (req, res) => {
  try {
    const { name, discription, price } = req.body;
    const image = req.file?.path; // cloudinary url

    if (!name || !discription || !price || !image) {
      return res.json({ success: false, message: "All fields required" });
    }

    const newItem = new Item({ name, discription, price, image });
    await newItem.save();

    return res.json({ success: true, data: newItem });
  } catch (error) {
    console.error(error);
    return res.json({ success: false, message: "Something went wrong" });
  }
};


const displayItems = async (req, res) => {
    try {
        const allItems =await Item.find();
// console.log(allItems?.data);

        return res.json({
            success: true,
            data: allItems
        })
    } catch (error) {
        console.log(error.message);

        return res.json({
            success: false,
            message: "Something went wrong",
        })

    }
}

// const updateItem = async (req, res) => {
//     try {
//         const { id}=req.params;
//         const {formdata} = req.body;
//         console.log("Formdata",formdata);
//         console.log("ID",id);

        
//         if (!id && !formdata) {
//             return res.json({
//                 message: "Something went wrong"
//             })
//         }

//         const item = await Item.findOneAndUpdate(
//             { _id: id },        // filter
//             { $set: formdata }, // update
//             { new: true }       // return updated document
//         );

//         if (!item) {
//             return res.json({
//                 success: false,
//                 message: "Item not found",
//             });
//         }

//         return res.json({
//             success: true,
//             data: item,
//         });
//     } catch (error) {
//         console.log(error);
//         return res.json({
//             success: false,
//             message: "Something went wrong",
//         })
//     }
// }


const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, discription, price } = req.body;
    const image = req.file?.path; // optional new image

    const updateData = { name, discription, price };
    if (image) updateData.image = image;

    const item = await Item.findByIdAndUpdate(id, updateData, { new: true });

    if (!item) return res.json({ success: false, message: "Item not found" });

    return res.json({ success: true, data: item });
  } catch (error) {
    console.error(error);
    return res.json({ success: false, message: "Something went wrong" });
  }
};


const deleteItem = async (req, res) => {
    try {

        const { id } = req.params;
console.log(id);

        if (!id) {
            return res.json({
                success: false,
                message: "Item not found",
            })
        }

        const item = await Item.findByIdAndDelete(id)

        if (!item) {
            return res.json({
                success: false,
                message: "Item not found",
            });
        }

        return res.json({
            success: true,
            message: 'Item deleted '
        });

    } catch (error) {
        console.log(error);
        return res.json({
            success: false,
            message: "Something went wrong",
        })
    }
}

export { addItem, displayItems, updateItem, deleteItem }