import { useEffect, useState } from "react";
import { postData, updateData } from "../api/PostApi";

export const Form = ({data,setData,updateDataApi,setUpdateDataApi}) => {
   const[addData,setAddData] = useState({
    title: "",
    body: ""
   })

   let isEmpty = Object.keys(updateDataApi).length === 0;
console.log("Value of isEmpty : ",isEmpty);
   //get the updated data and add into input field
   useEffect(() => {
   updateDataApi &&
   setAddData({
   title: updateDataApi.title || "",
   body: updateDataApi.body || "",
   })
   }
   ,[updateDataApi])
   const handleInputChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setAddData((prev) => {
  return{
    ...prev,
    [name]: value
  }      
    })
   }
   const addPostData = async() => {
    const res = await postData(addData);
    console.log("Response",res.data);
    if((res.status == 201)){
      setData([...data,res.data])
      setAddData({title: "",body: ""})
    }
   }

   //updatePostData
   const updatePostData = async() =>{
    try {
      const res = await updateData(updateDataApi.id,addData);
      console.log(res);      
      if(res.status === 200){
      setData((prev) => {
       return prev.map((curElem) => {
        return curElem.id === res.data.id ? res.data : curElem;
       })
      })
      setAddData({title: "",body: ""})
      setUpdateDataApi({});

    }
    } catch ({error}) {
      console.log(error);
    }
   }


   //form submission
   const handleFormSubmit = (e) => {
  e.preventDefault();
  const action = e.nativeEvent.submitter.value;
  if(action === "Add"){
    addPostData();
  }
  else if(action === "Edit"){
    updatePostData();
  }
   }
  return (
    <form onSubmit={handleFormSubmit}
      className="
        w-lvw 
        mx-auto 
        flex 
        flex-col sm:flex-row 
        items-center 
        gap-4 
        px-4 py-4 
        mb-1    
        bg-gray-200 
        backdrop-blur-md 
        border border-white/20 
        rounded-xl 
        shadow-lg
      "
    >
      {/* Title Input */}
      <div className="w-full sm:w-1/3">
        <input
          type="text"
          autoComplete="off"
          id="title"
          name="title"
          placeholder="Add Title"
          value={addData.title}
          onChange={handleInputChange}
          className="
            w-full 
            px-4 py-2 
            text-black 
            bg-white 
            border border-white/20 
            rounded-lg 
            placeholder-slate-300 
            focus:outline-none 
            focus:ring-2 
            focus:ring-indigo-400/50
          "
        />
      </div>

      {/* Body Input */}
      <div className="w-full sm:w-1/2">
        <input
          type="text"
          autoComplete="off"
          id="body"
          name="body"
          placeholder="Add Post"
          value={addData.body}
          onChange={handleInputChange}
          className="
            w-full 
            px-4 py-2 
            text-black 
            bg-white  
             border border-white/20 
            rounded-lg 
            placeholder-slate-300 
            focus:outline-none 
            focus:ring-2 
            focus:ring-indigo-400/50
          "
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="
          px-5 py-2 
          rounded-lg 
          text-white 
          font-semibold 
          bg-blue-600 
          hover:bg-indigo-400 
          transition 
          shadow-md 
          active:scale-95
        "
        value={isEmpty ? "Add" : "Edit"}
      >
        {isEmpty ? "Add" : "Edit"}
      </button>
    </form>
  );
};
