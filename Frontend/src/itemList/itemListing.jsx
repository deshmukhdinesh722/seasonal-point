// // import React, { useEffect, useState } from 'react'
// // import { styled } from '@mui/material/styles';
// // import Table from '@mui/material/Table';
// // import TableBody from '@mui/material/TableBody';
// // import TableCell, { tableCellClasses } from '@mui/material/TableCell';
// // import TableContainer from '@mui/material/TableContainer';
// // import TableHead from '@mui/material/TableHead';
// // import TableRow from '@mui/material/TableRow';
// // import Paper from '@mui/material/Paper';
// // import SettingsSuggestRoundedIcon from '@mui/icons-material/SettingsSuggestRounded';
// // import BackspaceRoundedIcon from '@mui/icons-material/BackspaceRounded';
// // import EditRoundedIcon from '@mui/icons-material/EditRounded';
// // import Box from '@mui/material/Box';
// // import TextField from '@mui/material/TextField';
// // import SearchIcon from '@mui/icons-material/Search';
// // import Stack from '@mui/material/Stack';
// // import Button from '@mui/material/Button';
// // import Dialog from '@mui/material/Dialog';
// // import DialogActions from '@mui/material/DialogActions';
// // import DialogContent from '@mui/material/DialogContent';
// // import DialogContentText from '@mui/material/DialogContentText';
// // import DialogTitle from '@mui/material/DialogTitle';
// // import Slide from '@mui/material/Slide';
// // // import { TransitionProps } from '@mui/material/transitions';
// // import axios from'axios';
// // import CloudUploadIcon from '@mui/icons-material/CloudUpload';

// // const VisuallyHiddenInput = styled('input')({
// //   clip: 'rect(0 0 0 0)',
// //   clipPath: 'inset(50%)',
// //   height: 1,
// //   overflow: 'hidden',
// //   position: 'absolute',
// //   bottom: 0,
// //   left: 0,
// //   whiteSpace: 'nowrap',
// //   width: 1,
// // });

// // function ItemListing() {
// //     const [rows, setRows] = useState([])
// //     const [item,setItem]=useState([]);
// //     const[o,setO]=useState('')
// //     const[oDelete,setODelete]=useState('')
// //     const[oAdd,setOAdd]=useState('')
// //     const[itemId,setItemId]=useState('')
// //     const[name,setName]=useState('')
// //     const[image,setImage]=useState('')
// //     const[discription,setDiscription]=useState('')
// //     const[price,setPrice]=useState('')
 
// //     const handleClose=()=>{
// //         setO('')
// //         setOAdd('')
// //         setODelete('')
// //     }
// //     useEffect(()=> {
// //     const fetchItems = async () => {
// //         try {
// //             const result = await axios.get(`http://localhost:5000/api/displayItem`);
// //             // console.log(result?.data?.data);
// //             setItem(result?.data?.data || []); 
// //         } catch (error) {
// //             console.error("Error fetching items:", error);
// //         }
// //     };

// //     fetchItems();
// // },[])

// // async function handleDelete(itemId){
// //         const result = await axios.delete(`http://localhost:5000/api/deleteItem/${itemId}`);
// //         // console.log("Item Deleted");
// //         //  setItem(item.filter((item) => item.id !== id));
// //           setItem((prev) => prev.filter((i) => i._id !== itemId)); 
// //       setODelete('')

        


// // }

// // async function handleDeleteDialog(){
// //       setODelete('open')
// // }

// // async function handleAddItem(){
// //     setOAdd('open')
// // }

// // async function handleAdd(){
// //        const result = await axios.post(`http://localhost:5000/api/addItem`,{name,image,discription,price});
// //        setOAdd('')
// //        console.log(result);
       
       
    
// // }

// // async function handleUpdateItem(ite){
// //     const formdata={
// //         name:name,
// //         image:image,
// //         discription:discription,
// //         price:price
// //     }
// //      const result = await axios.put(`http://localhost:5000/api/updateItem/${itemId}`,{formdata});
      
// //        console.log(formdata);
// //        setO('')
       
       
    
// // }
// // async function handleUpdate(item){
       
       

// //         setO('open')
// //         setItemId(item._id)
// //         setName(item.name);
// //         setImage(item.image);
// //         setDiscription(item.discription);
// //         setPrice(item.price);
// //          console.log(item.name);
    
         
        


// // }

// //     return (
// //         <div className='p-3 '>
// //             <div className='lg:flex gap-10'>
// //                 <div className='flex lg:pb-7 pb-4'>
// //                     <Box
// //                         component="form"
// //                         sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
// //                         noValidate
// //                         autoComplete="off"
// //                     >
// //                         <TextField id="outlined-basic" label="Search" variant="outlined" />
// //                     </Box>
// //                     <p className='p-5'>
// //                         <SearchIcon align='center' className='cursor-pointer' />
// //                     </p>
// //                 </div>
// //                 <div className='flex lg:pb-7 pb-4 p-3 lg:p-2  w-80 lg:pb-10'>
// //                     <Button variant="outlined" onClick={() => handleAddItem()}>Add Item</Button>
// //                 </div>
// //                 <React.Fragment>
// //             <div className=' w-full'>
// //             <Dialog
// //                 open={oAdd}>
// //                 <DialogTitle>{"Item Information"}</DialogTitle>
// //                 <DialogContent>
// //                   <DialogContentText id="alert-dialog-slide-description">
// //                <div className='pt-10 lg:p-20  '>
// //                     <p className='flex'> <TextField id="outlined-basic"  label="Name"  variant="outlined" onChange={(e)=>setName(e.target.value)} /></p><br/><br/>
// //                     <p className='flex'><TextField id="outlined-basic" label="Image"   variant="outlined" onChange={(e)=>setImage(e.target.value)} /></p><br/><br/>
// //                       <Button
// //                        component="label"
// //                        role={undefined}
// //                        variant="contained"
// //                        tabIndex={-1}
// //                        startIcon={<CloudUploadIcon />}
// //                      >
// //                     Upload Image
// //                        <VisuallyHiddenInput
// //                          type="file"
// //                          onChange={(event) => console.log(event.target.files)}
// //                          multiple
// //                        />
// //     </Button>
// //                     <br/><br/>
// //                     <p className='flex'><TextField id="outlined-basic"  label="Discription"   variant="outlined" onChange={(e)=>setDiscription(e.target.value)} /></p><br/><br/>
// //                     <p className='flex'><TextField id="outlined-basic"   label="Price"  variant="outlined" onChange={(e)=>setPrice(e.target.value)} /></p><br/><br/>
        
// //                </div>
        
// //                   </DialogContentText>
// //                 </DialogContent>
// //                 <DialogActions>
// //                   <Button onClick={handleClose}>Cancel</Button>{/**/}
// //                   <Button onClick={handleAdd} >Add</Button>{/*onClick={handleClose}*/}
// //                 </DialogActions>
// //               </Dialog>
// //             </div>
// //             </React.Fragment>
// //             </div>
        
// // <TableContainer component={Paper}>
// //                 <Table sx={{ minWidth: 700 }} aria-label="customized table">
// //                     <TableHead>
// //                         <TableRow>
// //                             {/* <TableCell align='center'>Dessert (100g serving)</TableCell> */}
// //                             <TableCell align='center'>sr no</TableCell>
// //                             <TableCell align='center'>Name</TableCell>
// //                             <TableCell align='center'>Image</TableCell>
// //                             <TableCell align='center'>Discription</TableCell>
// //                             <TableCell align='center'>Price</TableCell>
// //                             <TableCell align='center'><SettingsSuggestRoundedIcon /></TableCell>

// //                         </TableRow>
// //                     </TableHead>
// //   {
// //                 item?
// //                 item.map((i,index)=>(
// //                     <>
// //                     <TableBody>
// //                         {/* {rows.map((row) => ( */}
// //                         <TableRow >{/*key={row.name}*/}

// //                             <TableCell align="center">{index+1}</TableCell>
// //                             <TableCell align="center">{i.name}</TableCell>
// //                             <TableCell align="center">
// //                                 <div className='justify-end'>
// //                                     <img height='50' width='50' src='https://documents.iplt20.com/ipl/IPLHeadshot2025/57.png' />
// //                                 </div>
// //                             </TableCell>
// //                             <TableCell align="center">{i.discription}</TableCell>
// //                             <TableCell align="center">{i.price}</TableCell>
// //                             <TableCell align="center">
// //                                 <div className="flex gap-5 lg:gap-10 justify-center">
// //                                     <EditRoundedIcon className="cursor-pointer text-blue-500" onClick={() => handleUpdate(i)}/>
// //                                     <BackspaceRoundedIcon className="cursor-pointer text-red-500" onClick={() => handleDelete(i._id)}/>
// //                                 </div>
// //                             </TableCell>

// //                         </TableRow>
// //                         {/* ))} */}
// //                     </TableBody>
              
// //             <React.Fragment>
// //             <div className=' w-full'>
// //             <Dialog
// //                 open={o}>
// //                 <DialogTitle>{"Item Information"}</DialogTitle>
// //                 <DialogContent>
// //                   <DialogContentText id="alert-dialog-slide-description">
// //                <div className='pt-10 lg:p-20  '>
// //                     <p className='flex'><p className='p-5 '>Name:</p>  <TextField id="outlined-basic"  value={name} onChange={(e)=>setName(e.target.value)} variant="outlined" /></p><br/><br/>
// //                     <p className='flex'><p className='p-5 '>Image:</p><TextField id="outlined-basic"    value={image}  onChange={(e)=>setImage(e.target.value)} variant="outlined" /></p><br/><br/>
// //                     <p className='flex'><p className='p-5 '>Discription:</p><TextField id="outlined-basic"    value={discription} onChange={(e)=>setDiscription(e.target.value)} variant="outlined" /></p><br/><br/>
// //                     <p className='flex'><p className='p-5 '>Price:</p><TextField id="outlined-basic"    value={price} onChange={(e)=>setPrice(e.target.value)} variant="outlined" /></p><br/><br/>
        
// //                </div>
        
// //                   </DialogContentText>
// //                 </DialogContent>
// //                 <DialogActions>
// //                   <Button onClick={handleClose}>Cancel</Button>{/**/}
// //                   <Button onClick={()=>handleUpdateItem(i)}>Save</Button>{/*onClick={handleClose}*/}
// //                 </DialogActions>
// //               </Dialog>
// //             </div>
// //             </React.Fragment>
// //                       </>))
// //                 :<>No Data</>
// //             }
// //                 </Table>
// //             </TableContainer>
              
        

// //         </div>
// //     )
// // }

// // export default ItemListing



// import React, { useEffect, useState } from 'react';
// import { styled } from '@mui/material/styles';
// import Table from '@mui/material/Table';
// import TableBody from '@mui/material/TableBody';
// import TableCell from '@mui/material/TableCell';
// import TableContainer from '@mui/material/TableContainer';
// import TableHead from '@mui/material/TableHead';
// import TableRow from '@mui/material/TableRow';
// import Paper from '@mui/material/Paper';
// import SettingsSuggestRoundedIcon from '@mui/icons-material/SettingsSuggestRounded';
// import BackspaceRoundedIcon from '@mui/icons-material/BackspaceRounded';
// import EditRoundedIcon from '@mui/icons-material/EditRounded';
// import Box from '@mui/material/Box';
// import TextField from '@mui/material/TextField';
// import SearchIcon from '@mui/icons-material/Search';
// import Button from '@mui/material/Button';
// import Dialog from '@mui/material/Dialog';
// import DialogActions from '@mui/material/DialogActions';
// import DialogContent from '@mui/material/DialogContent';
// import DialogContentText from '@mui/material/DialogContentText';
// import DialogTitle from '@mui/material/DialogTitle';
// import axios from 'axios';
// import CloudUploadIcon from '@mui/icons-material/CloudUpload';

// const VisuallyHiddenInput = styled('input')({
//   clip: 'rect(0 0 0 0)',
//   clipPath: 'inset(50%)',
//   height: 1,
//   overflow: 'hidden',
//   position: 'absolute',
//   bottom: 0,
//   left: 0,
//   whiteSpace: 'nowrap',
//   width: 1,
// });

// function ItemListing() {
//   const [item, setItem] = useState([]);
//   const [o, setO] = useState('');
//   const [oAdd, setOAdd] = useState('');
//   const [itemId, setItemId] = useState('');
//   const [name, setName] = useState('');
//   const [image, setImage] = useState('');
//   const [discription, setDiscription] = useState('');
//   const [price, setPrice] = useState('');
//   const [searchTerm, setSearchTerm] = useState('');
// //   const [imageFile,setImageFile]=useState(null);
// //   const [uplodedImageUrl,setUploadedImageUrl]=useState('');

//   const handleClose = () => {
//     setO('');
//     setOAdd('');
//   };

//   useEffect(() => {
//     const fetchItems = async () => {
//       try {
//         const result = await axios.get(`http://localhost:5000/api/displayItem`);
//         setItem(result?.data?.data || []);
//       } catch (error) {
//         console.error('Error fetching items:', error);
//       }
//     };

//     fetchItems();
//   }, []);

//   // ✅ Delete
//   async function handleDelete(itemId) {
//     try {
//       await axios.delete(`http://localhost:5000/api/deleteItem/${itemId}`);
//       setItem((prev) => prev.filter((i) => i._id !== itemId));
//     } catch (err) {
//       console.error('Delete failed:', err);
//     }
//   }

//   // ✅ Add
// async function handleAddItem(){
//     setOAdd('open')
//     //   setItemId('');
//     setName('');
//     setImage('');
//     setDiscription('');
//     setPrice('');
// }
// async function handleAdd(){
//        const result = await axios.post(`http://localhost:5000/api/addItem`,{name,image,discription,price});
//        setOAdd('')
//        console.log(result);
   
           
// }

//   // ✅ Update
//   async function handleUpdateItem() {
//     try {
//       const formdata = { name, image, discription, price };
//       await axios.put(
//         `http://localhost:5000/api/updateItem/${itemId}`,
//         formdata
//       );

//       setItem((prev) =>
//         prev.map((i) => (i._id === itemId ? { ...i, ...formdata } : i))
//       );

//       setO('');
//     } catch (err) {
//       console.error('Update failed:', err);
//     }
//   }

//   function handleUpdate(item) {
//     setO('open');
//     setItemId(item._id);
//     setName(item.name);
//     setImage(item.image);
//     setDiscription(item.discription);
//     setPrice(item.price);
//   }

//   // ✅ Search filter
//   const filteredItems = item.filter(
//     (i) =>
//       i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       i.discription.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       i.price.toString().includes(searchTerm)
//   );

//   return (
//     <div className="p-3">
//       <div className="flex lg:gap-10">
//         {/* Search */}
//         <div className="flex lg:pb-7 pb-4">
//           <Box
//             component="form"
//             sx={{ '& > :not(style)': { m: 1, width: '20ch', } }}
//             noValidate
//             autoComplete="off"
//           >
//             <TextField
            
//               id="outlined-basic"
//               label="Search"
//               variant="outlined"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </Box>
//           <p className="lg:p-5 lg:flex hidden">
//             <SearchIcon align="center" className="cursor-pointer" />
//           </p>
//         </div>

//         {/* Add Button */}
//         <div className="flex lg:pb-7 pb-4 lg:p-2 lg:h-25 h-20 pt-2 lg:w-80 lg:pb-10">
//           <Button variant="outlined" onClick={handleAddItem}>
//             Add Item
//           </Button>
//         </div>

//         {/* Add Item Dialog */}
//         <Dialog open={oAdd}>
//           <DialogTitle>{"Add Item"}</DialogTitle>
//           <DialogContent>
//             <DialogContentText>
//               <div className="pt-10 lg:p-20">
//                 <p className="flex">
//                   <TextField
//                     label="Name"
//                     variant="outlined"
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                   />
//                 </p>
//                 <br />
//                 <p className="flex">
//                   <TextField
//                     label="Image"
//                     variant="outlined"
//                     value={image}
//                     onChange={(e) => setImage(e.target.value)}
//                   />
//                 </p>
//                 <br />
//                 <Button
//                   component="label"
//                   role={undefined}
//                   variant="contained"
//                   tabIndex={-1}
//                   startIcon={<CloudUploadIcon />}
//                 >
//                   Upload Image
//                   <VisuallyHiddenInput
//                     type="file"
//                     onChange={(event) =>
//                       console.log(event.target.files[0].name)
//                     }
//                   />
//                 </Button>
//                 <br />
//                 <p className="flex">
//                   <TextField
//                     label="Discription"
//                     variant="outlined"
//                     value={discription}
//                     onChange={(e) => setDiscription(e.target.value)}
//                   />
//                 </p>
//                 <br />
//                 <p className="flex">
//                   <TextField
//                     label="Price"
//                     variant="outlined"
//                     value={price}
//                     onChange={(e) => setPrice(e.target.value)}
//                   />
//                 </p>
//               </div>
//             </DialogContentText>
//           </DialogContent>
//           <DialogActions>
//             <Button onClick={handleClose}>Cancel</Button>
//             <Button onClick={handleAdd}>Add</Button>
//           </DialogActions>
//         </Dialog>
//       </div>

//       {/* Table */}
//       <TableContainer component={Paper}>
//         <Table sx={{ minWidth: 700 }} aria-label="customized table">
//           <TableHead>
//             <TableRow>
//               <TableCell align="center">Sr No</TableCell>
//               <TableCell align="center">Name</TableCell>
//               <TableCell align="center">Image</TableCell>
//               <TableCell align="center">Discription</TableCell>
//               <TableCell align="center">Price</TableCell>
//               <TableCell align="center">
//                 <SettingsSuggestRoundedIcon />
//               </TableCell>
//             </TableRow>
//           </TableHead>

//           {filteredItems.length > 0 ? (
//             filteredItems.map((i, index) => (
//               <TableBody key={i._id}>
//                 <TableRow>
//                   <TableCell align="center">{index + 1}</TableCell>
//                   <TableCell align="center">{i.name}</TableCell>
//                   <TableCell align="center">
//                    <center> <img height="50" width="50" src={i.image} alt={i.name} /></center>
//                    {/* <img height="50" width="50" src="https://i.pinimg.com/736x/67/89/2f/67892f6f0980bee446f01794a5aba8f3.jpg" alt={i.name} /> */}
//                   </TableCell>
//                   <TableCell align="center">{i.discription}</TableCell>
//                   <TableCell align="center">{i.price}</TableCell>
//                   <TableCell align="center">
//                     <div className="flex gap-5 lg:gap-10 justify-center">
//                       <EditRoundedIcon
//                         className="cursor-pointer text-blue-500"
//                         onClick={() => handleUpdate(i)}
//                       />
//                       <BackspaceRoundedIcon
//                         className="cursor-pointer text-red-500"
//                         onClick={() => handleDelete(i._id)}
//                       />
//                     </div>
//                   </TableCell>
//                 </TableRow>
//               </TableBody>
//             ))
//           ) : (
//             <TableBody>
//               <TableRow>
//                 <TableCell colSpan={6} align="center">
//                   No results found
//                 </TableCell>
//               </TableRow>
//             </TableBody>
//           )}
//         </Table>
//       </TableContainer>

//       {/* Update Dialog */}
//       <Dialog open={o}>
//         <DialogTitle>{"Update Item"}</DialogTitle>
//         <DialogContent>
//           <DialogContentText>
//             <div className="pt-10 lg:p-20">
//               <p className="flex">
//                 <TextField
//                   label="Name"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                 />
//               </p>
//               <br />
//               <p className="flex">
               
//                 <img src={image} height="50" width="50" alt="" />
//               </p>
//               <br />
//               <p className="flex">
//                 <TextField
//                   label="Discription"
//                   value={discription}
//                   onChange={(e) => setDiscription(e.target.value)}
//                 />
//               </p>
//               <br />
//               <p className="flex">
//                 <TextField
//                   label="Price"
//                   value={price}
//                   onChange={(e) => setPrice(e.target.value)}
//                 />
//               </p>
//             </div>
//           </DialogContentText>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleClose}>Cancel</Button>
//           <Button onClick={handleUpdateItem}>Save</Button>
//         </DialogActions>
//       </Dialog>
//     </div>
//   );
// }

// export default ItemListing;


import React, { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Button,
  Box,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import SettingsSuggestRoundedIcon from "@mui/icons-material/SettingsSuggestRounded";
import BackspaceRoundedIcon from "@mui/icons-material/BackspaceRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import ResponsiveAppBar from '../header/header';
import axios from "axios";
import Footer from "../footer/footer";


const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

function ItemListing() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [oAdd, setOAdd] = useState("");
  const [oShow, setOShow] = useState("");
  const [oEdit, setOEdit] = useState("");
  const [itemId, setItemId] = useState("");

  // form states
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [discription, setDiscription] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    try {
      const result = await axios.get(`${import.meta.env.VITE_API_URL}/api/displayItem`);
      setItems(result?.data?.data || []);
    } catch (err) {
      console.error("Error fetching items:", err);
    }
  }

  async function handleDelete(id) {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/deleteItem/${id}`);
      setItems((prev) => prev.filter((i) => i._id !== id)); // instantly update
    } catch (err) {
      console.error("Delete failed:", err);
    }
  }
async function handleAddDialog(){
     setOAdd("add")
      resetForm()
}
// async function handleShowDialog(item){
//      setOShow("show")
//     setName(item?.name);
//     setImage(URL.createObjectURL(item?.image));
//     setDiscription(item?.discription);
//     setPrice(item?.price);
//     // setItemId("");
//     console.log(item);
    
      
// }
  async function handleAdd() {
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("image", image); // file
      formData.append("discription", discription);
      formData.append("price", price);

      const result = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/addItem`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      const savedItem = result.data.data || result.data;
      setItems((prev) => [...prev, savedItem]); // instantly update UI
      resetForm();
      setOAdd("");
    
    } catch (err) {
      console.error("Add failed:", err);
    }
  }

  async function handleUpdate() {
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("discription", discription);
      formData.append("price", price);
      if (image) formData.append("image", image);

      const result = await axios.put(
        `${import.meta.env.VITE_API_URL}/api/updateItem/${itemId}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      const updatedItem = result.data.data || result.data;
      setItems((prev) =>
        prev.map((i) => (i._id === itemId ? updatedItem : i))
      );
      resetForm();
      setOEdit("");
    } catch (err) {
      console.error("Update failed:", err);
    }
  }

  function resetForm() {
    setName("");
    setImage(null);
    setDiscription("");
    setPrice("");
    setItemId("");
  }

  const filteredItems = items.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-3 font-extralight lg:pt-30">
  {/* <ResponsiveAppBar/> */}

     {/* Sticky Search + Add Item */}
<div 
className="pb-0"
  style={{ 
    position: "sticky", 
    top: 0, 
    zIndex: 10, 
    background: "white", 
    padding: "5px",
    
  }}
>
  <div className="flex gap-0 lg:gap-10">
    {/* Search */}
    <div className="flex lg:pb-7 ">
      <Box sx={{ "& > :not(style)": { m: 1, width: "27ch" ,} }}>
        <TextField
          label="Search"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Box>
    </div>

    {/* Add Item Button */}
    <div className="flex pb-4 lg:p-3 lg:h-25  pt-3 h-20 lg:w-80 lg:pb-10">
      <Button  variant="outlined" onClick={handleAddDialog}>
        <p className="lg:text-[20px] text-[9px]">Add Product </p>
      </Button>
    </div>
  </div>
</div>


      {/* Add Dialog */}
      <Dialog open={oAdd === "add"} onClose={() => setOAdd("")}>
        <DialogTitle>Add Item</DialogTitle>
        <DialogContent className="flex flex-col gap-4">
          <TextField
            label="Name"
            variant="outlined"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            label="Description"
             multiline
             rows={4}
            variant="outlined"
            value={discription}
            onChange={(e) => setDiscription(e.target.value)}
          />
          <TextField
            label="Price"
            type="number"
            variant="outlined"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <Button component="label"  variant="outlined"   startIcon={<CloudUploadIcon />} >
            Upload Image
            <VisuallyHiddenInput
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </Button>
          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt="preview"
              width="100"
              height="100"
              style={{ marginTop: "10px", borderRadius: "8px" }}
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOAdd("")}>Cancel</Button>
          <Button onClick={handleAdd}>Add</Button>
        </DialogActions>
      </Dialog>

      {/* Show Dialog */}
       <Dialog open={oShow === "show"} onClose={() => setOShow("")}>
        <DialogTitle>Product Information</DialogTitle>
        <DialogContent className="flex flex-col gap-4">
        
           <Card sx={{ maxWidth: 500 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={image}
          alt="green iguana"
        />
      
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {name}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {discription}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOShow("")}>Back</Button>
        </DialogActions>
      </Dialog>
          

      {/* Edit Dialog */}
      <Dialog open={oEdit === "edit"} onClose={() => setOEdit("")}>
        <DialogTitle>Edit Item</DialogTitle>
        <DialogContent className="flex flex-col gap-4">
          <TextField
            label="Name"
            variant="outlined"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
           
          <TextField
            label="Description"
             multiline
             rows={4}
            variant="outlined"
            value={discription}
            onChange={(e) => setDiscription(e.target.value)}
          />
          <TextField
            label="Price"
            type="number"
            variant="outlined"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <Button component="label" variant="outlined" startIcon={<CloudUploadIcon />}>
            Upload New Image
            <VisuallyHiddenInput
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </Button>
          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt="preview"
              width="100"
              height="100"
              style={{ marginTop: "10px", borderRadius: "8px" }}
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOEdit("")}>Cancel</Button>
          <Button onClick={handleUpdate}>Save</Button>
        </DialogActions>
      </Dialog>

      {/* Table */}
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }}>
          <TableHead>
            <TableRow sx={{ background: "#F0FFFF", "&.Mui-selected": { background: "cyan" }}}>
              <TableCell align="center"><b>Sr No</b></TableCell>
              <TableCell align="center"><b>Name</b></TableCell>
              <TableCell align="center"><b>Image</b></TableCell>
              <TableCell align="center"><b>Description</b></TableCell>
              <TableCell align="center"><b>Price</b></TableCell>
              <TableCell align="center">
                <SettingsSuggestRoundedIcon />
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredItems.length ? (
              filteredItems.map((i, index) => (<>
                <TableRow key={i._id}>
                  <TableCell align="center" onClick={()=>{console.log(i?.image)}}>{index + 1}</TableCell>
                  <TableCell className="cursor-pointer" align="center"
                  onClick={() => {
                //  setOShow("show")
                 
                  }}
                  >{i.name}</TableCell>
                  <TableCell align="center">
                    <center><img
                      src={i.image}
                      alt={i.name}
                      height="100"
                      width="150"
                      style={{ objectFit: "cover" }}
                    /></center>
                  </TableCell>
                  <TableCell align="center">{i.discription}</TableCell>
                  <TableCell align="center">{i.price}</TableCell>
                  <TableCell align="center">
                    <div className="flex gap-5 justify-center">
                      <EditRoundedIcon
                        className="cursor-pointer text-blue-500"
                        onClick={() => {
                          setOEdit("edit");
                          setItemId(i._id);
                          setName(i.name);
                          setDiscription(i.discription);
                          setPrice(i.price);
                          setImage(null); // reset to force new selection
                        }}
                      />
                      <BackspaceRoundedIcon
                        className="cursor-pointer text-red-500"
                        onClick={() => handleDelete(i._id)}
                      />
              
                    </div>
                  </TableCell>
                </TableRow>
      </>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No Data
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      
    </div>
  );
}

export default ItemListing;
