// import { Router } from "express";
// import { addItem, deleteItem, displayItems, updateItem } from "../controller/items.controller.js";

// const router = Router();

// router.route('/displayItem').get(displayItems);
// router.route('/addItem').post(addItem);
// router.route('/updateItem/:id').put(updateItem);
// router.route('/deleteItem/:id').delete(deleteItem);

// export default router;

import { Router } from "express";
import { addItem, deleteItem, displayItems, updateItem } from "../controller/items.controller.js";
import { upload } from "../config/cloudinary.js";

const router = Router();

router.route("/displayItem").get(displayItems);

// 🆕 upload.single("image") means frontend must send `image` field
router.route("/addItem").post(upload.single("image"), addItem);

router.route("/updateItem/:id").put(upload.single("image"), updateItem);
router.route("/deleteItem/:id").delete(deleteItem);

export default router;
