import React,{useState,useEffect} from 'react'
import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'

function PostCard({$id, title, featuredImage}) {
    const [imageUrl, setImageUrl] = useState(null);

    useEffect(() => {
        const loadImage = async () => {
            try {
                const url = await appwriteService.getFilePreview(featuredImage); // or getFileDownload
                console.log("url Image: ",url);
                setImageUrl(url);
            } catch (error) {
                console.error("Failed to load image:", error);
            }
        };

        if (featuredImage) {
            loadImage();
        }
    }, [featuredImage]);
  return (
    <Link to={`/post/${$id}`}>
        <div className='w-full bg-gray-100 rounded-xl p-4'>
            <div className='w-full justify-center mb-4'>
                {imageUrl ? (
                        <img src={imageUrl} alt="Post" className='rounded-xl' />
                    ) : (
                        <div className='w-full h-40 bg-gray-300 rounded-xl animate-pulse' />
                    )}

            </div>
            <h2
            className='text-xl font-bold'
            >{title}</h2>
        </div>
    </Link>
  )
}


export default PostCard