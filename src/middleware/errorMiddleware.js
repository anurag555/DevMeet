const errorMiddleware = (err, req, res, next) => {

  if (res.headersSent) return next(err)

  console.error(err)
   //================
   //signup errors
   //

   if(err.name==="ValidateSignupError")
   {
      return res.status(400).json({
    success: false,
    message: err.message
    });
   }

    //================
   //signin errors
   //

   if(err.name==="ValidateSigninerror")
   {
      return res.status(400).json({
    success: false,
    message: err.message
    });
   }

   //=====Autherror

   if(err.name==="AuthError")
   {
    return res.status(400).json({
      success:false,
      message:err.message
    });
   }

   //====== connection request error 
   if(err.name==="requestErrorr")
   {
    return res.status(400).json({
      success:false,
      message:err.message
    });
   }
   //=======connection request review request

   if(err.name==="reviewError")
   {
    return res.status(400).json({
      success:false,
      message:err.message
    });
   }

  // ====================
  // Mongoose Validation
  // ====================
  if (err.name === "ValidationError") {
    const errors = {}

    for (const key in err.errors) {
      errors[key] = err.errors[key].message
    }

    return res.status(400).json({
      success: false,
      errors
    })
  }

  // ====================
  // Duplicate key
  // ====================
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0]

    return res.status(400).json({
      success: false,
      message: `${field} already exists`
    })
  }

  // ====================
  // Invalid ObjectId
  // ====================
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format"
    })
  }
 // Update not allowed error
if (err.name === "UpdateNotAllowedError") {
  return res.status(400).json({
    success: false,
    message: err.message
  });
}

  // ====================
  // Default
  // ====================
  return res.status(500).json({
    success: false,
    message: "Internal server error"
  })

  
}

module.exports = { errorMiddleware }
