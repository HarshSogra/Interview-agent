
 import React from 'react'
 import { motion } from "motion/react"
 import {
     FaUserTie,
     FaBriefcase,
     FaFileUpload,
     FaMicrophoneAlt,
     FaChartLine,
 } from "react-icons/fa";
 import { useState } from 'react';
 import axios from "axios"
 import { ServerUrl } from '../App';
 import { useDispatch, useSelector } from 'react-redux';
 import { setUserData } from '../redux/userSlice';
+import { useNavigate } from 'react-router-dom';
 function Step1SetUp({ onStart }) {
     const {userData}= useSelector((state)=>state.user)
     const dispatch = useDispatch()
+    const navigate = useNavigate();
     const [role, setRole] = useState("");
     const [experience, setExperience] = useState("");
     const [mode, setMode] = useState("Technical");
     const [resumeFile, setResumeFile] = useState(null);
     const [loading, setLoading] = useState(false);
     const [projects, setProjects] = useState([]);
     const [skills, setSkills] = useState([]);
     const [resumeText, setResumeText] = useState("");
     const [analysisDone, setAnalysisDone] = useState(false);
     const [analyzing, setAnalyzing] = useState(false);
+    const [errorMessage, setErrorMessage] = useState("");
 
 
     const handleUploadResume = async () => {
         if (!resumeFile || analyzing) return;
+        setErrorMessage("");
         setAnalyzing(true)
 
         const formdata = new FormData()
         formdata.append("resume", resumeFile)
 
         try {
             const result = await axios.post(ServerUrl + "/api/interview/resume", formdata, { withCredentials: true })
 
             console.log(result.data)
 
             setRole(result.data.role || "");
             setExperience(result.data.experience || "");
             setProjects(result.data.projects || []);
             setSkills(result.data.skills || []);
             setResumeText(result.data.resumeText || "");
             setAnalysisDone(true);
 
             setAnalyzing(false);
 
         } catch (error) {
             console.log(error)
+            setErrorMessage(error?.response?.data?.message || "Failed to analyze resume. Please try again.");
             setAnalyzing(false);
         }
     }
 
     const handleStart = async () => {
+        const trimmedRole = role.trim();
+        const trimmedExperience = experience.trim();
+
+        if (!userData) {
+            setErrorMessage("Please login first to start interview.");
+            navigate("/auth");
+            return;
+        }
+
+        if (!trimmedRole || !trimmedExperience) {
+            setErrorMessage("Role and experience are required.");
+            return;
+        }
+
+        setErrorMessage("");
         setLoading(true)
         try {
+           const result = await axios.post(ServerUrl + "/api/interview/generate-questions" , {role: trimmedRole, experience: trimmedExperience, mode , resumeText, projects, skills } , {withCredentials:true}) 
            console.log(result.data)
            if(userData){
             dispatch(setUserData({...userData , credits:result.data.creditsLeft}))
            }
            setLoading(false)
            onStart(result.data)
 
         } catch (error) {
             console.log(error)
+            setErrorMessage(error?.response?.data?.message || "Unable to start interview. Please try again.");
             setLoading(false)
         }
     }
     return (
         <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 0.6 }}
             className='min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4'>
 
             <div className='w-full max-w-6xl bg-white rounded-3xl shadow-2xl grid md:grid-cols-2 overflow-hidden'>
 
                 <motion.div
                     initial={{ x: -80, opacity: 0 }}
                     animate={{ x: 0, opacity: 1 }}
                     transition={{ duration: 0.7 }}
                     className='relative bg-gradient-to-br from-green-50 to-green-100 p-12 flex flex-col justify-center'>
 
                     <h2 className="text-4xl font-bold text-gray-800 mb-6">
                         Start Your AI Interview
                     </h2>
 
                     <p className="text-gray-600 mb-10">
                         Practice real interview scenarios powered by AI.
                         Improve communication, technical skills, and confidence.
@@ -226,46 +247,52 @@ function Step1SetUp({ onStart }) {
 
                                         <ul className='list-disc list-inside text-gray-600 space-y-1'>
                                             {projects.map((p, i) => (
                                                 <li key={i}>{p}</li>
                                             ))}
                                         </ul>
                                     </div>
                                 )}
 
                                 {skills.length > 0 && (
                                     <div>
                                         <p className='font-medium text-gray-700 mb-1'>
                                             Skills:</p>
 
                                         <div className='flex flex-wrap gap-2'>
                                             {skills.map((s, i) => (
                                                 <span key={i} className='bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm'>{s}</span>
                                             ))}
                                         </div>
                                     </div>
                                 )}
 
                             </motion.div>
                         )}
 
+                        {errorMessage && (
+                            <p className='text-red-600 text-sm bg-red-50 border border-red-100 rounded-lg px-3 py-2'>
+                                {errorMessage}
+                            </p>
+                        )}
+
 
                         <motion.button
                         onClick={handleStart}
                             disabled={!role || !experience || loading}
                             whileHover={{ scale: 1.03 }}
                             whileTap={{ scale: 0.95 }}
                             className='w-full disabled:bg-gray-600 bg-green-600 hover:bg-green-700 text-white py-3 rounded-full text-lg font-semibold transition duration-300 shadow-md'>
                             {loading ? "Staring...":"Start Interview"}
 
 
                         </motion.button>
                     </div>
 
                 </motion.div>
             </div>
 
         </motion.div>
     )
 }
 
 export default Step1SetUp
