import { useEffect, useState } from "react";
import { deletePost, getPost } from "../api/PostApi";
import { Form } from "./Form";

export const Posts = () => {
    const [data,setData] = useState([]);
    const [updateDataApi,setUpdateDataApi] = useState({});
      const getPostData = async() => {
    const res = await getPost();
    console.log(res);
    setData(res.data);
  }
  useEffect(() => {
    getPostData();
  },[])
// function to delete post
const handleDeletePost = async(id) => {
  try{
const res = await deletePost(id);
  if(res.status === 200){
    const newUpdatedPosts = data.filter((curPost) => {
      return curPost.id !== id;
    })
    setData(newUpdatedPosts);
  }
  else{
    console.log("Unable to delete post : ",res.status);
  }
  }catch(error){
    console.log(error);
  }
}

//handleUpdatePost
const handleUpdatePost = (curElem) => {
setUpdateDataApi(curElem);
}
  return(
    <>
    <section>
    <Form data={data} setData={setData} updateDataApi={updateDataApi} setUpdateDataApi={setUpdateDataApi} />
    </section>
  <section className="section-post py-10 px-4 bg-gray-200">
    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {data.map((curElem) => {
        const { id, body, title } = curElem;
        return (
          <li
            key={id}
            className="bg-white dark:bg-gray-900 shadow-md hover:shadow-xl transition-all duration-300 rounded-xl p-6 border border-gray-200 dark:border-gray-800"
          >
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/6 border border-white/4 text-2xl font-medium text-gray-700 ">
                        #{id}
                      </div>
            <p className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
              {title}
            </p>
          
            <p className="text-gray-600 dark:text-gray-300 mb-5 leading-relaxed">
              {body}
            </p>
                     
            <div className="flex gap-3">
              <button onClick={() => handleUpdatePost(curElem)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-lg text-sm transition-all">
                Edit
              </button>

              <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-lg text-sm transition-all" onClick={() => handleDeletePost(id)}>
                Delete
              </button>
            </div>
          </li>
        );
      })}
    </ol>
       <div className="text-center text-gray-500 text-sm mt-6">
        © {new Date().getFullYear()} <span className="text-green-500 font-semibold">CrudPerform(Developed By Nikhil Rawat)</span>.  
        All Rights Reserved.
      </div>
  </section>
  </>
);

  }
