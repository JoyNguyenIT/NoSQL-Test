const path = require("path");

const postUploadSingleFile = async (fileUpload) => {
    const ext = path.extname(fileUpload.name);
    const basename = path.basename(fileUpload.name, ext);
    let uploadPath = path.join(__dirname, "../public/images", basename + `-${Date.now()}${ext}`);

    // Dùng mv() để move file vào thư mục
    try {
        await fileUpload.mv(uploadPath);
        return {
            status: "success",
            message: uploadPath,
            error: "0"
        }
    } catch (error) {
        return {
            status: "success",
            message: uploadPath,
            error: error
        }
    }

}

const postUploadMultipleFile = async (filesUpload) => {
    filesUpload.forEach(async (image) => {
        const ext = path.extname(image.name);
        const basename = path.basename(image.name, ext);
        let uploadPath = path.join(__dirname, "../public/images", basename + `-${Date.now()}${ext}`);

        // Dùng mv() để move file vào thư mục
        try {
            await image.mv(uploadPath);
            return {
                status: "success",
                message: uploadPath,
                error: "0"
            }
        } catch (error) {
            return {
                status: "upload failed",
                message: uploadPath,
                error: error
            }
        }
    });


}

module.exports = { postUploadSingleFile, postUploadMultipleFile }