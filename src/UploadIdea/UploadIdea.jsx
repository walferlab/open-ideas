import React from "react";

import Navbar from "../components/Navbar";

import { useState } from "react";

import { supabase } from "../supabaseClient";

import { useWinHeight, useWinWidth } from "../assets/elements/spike";

import { SetTitle, Popup } from "../components/container";

import "../UploadIdea/UploadIdea.css";

export default function UploadIdea() {
  let width = useWinWidth();
  let height = useWinHeight();

  let popupType, popupText; 

  const [name, setname] = useState("");
  const [problem, setproblem] = useState("");
  const [sdg, setsdg] = useState("");
  const [solution, setsolution] = useState("");
  const [file, setfile] = useState(null);

  const handlesubmit = async (e) => {
    e.preventDefault();

    let fileUrl = null;

    if (file) {
      const filename = `${Date.now()}-${file.name}`;

      const { data, error } = await supabase.storage
        .from("form-images")
        .upload(filename, file);

      if (error) {
        console.error(error);
        return (
            popupType = "error",
            popupText = error
        );
      }

      const { data: publicUrl } = supabase.storage
        .from("form-images")
        .getPublicUrl(filename);

        fileUrl = publicUrl.publicUrl;
    }
    const { error } = await supabase.from("forms").insert([
      {
        name: name,
        sdg: sdg,
        problem: problem,
        solution: solution,
        images:file,
      }
    ]);

    if (error) {
      console.error(error);
      alert("Failed to submit");
    } else {
      popupText='Form Submitted';
      popupType='success';
      setname("");
      setsdg("");
      setproblem("");
      setsolution("");
      setfile(null);
    }

  };

return (
    <>
        <Navbar />
        <main className="form-wrapper">
            <SetTitle
                heading="Share Your Idea"
                subheading="Help others discover innovative solutions"
            />

            <Popup
            type={popupType}
            text={popupText}/>

            <form onSubmit={handlesubmit} className="ideaForm">
                    
                    <div className="input-label">Your Full Name</div>
                    <input className="input-text" type="text" name="Name" value={name} onChange={(e)=> setname(e.target.value)} required placeholder="Your Name" autoComplete="true"/>

                    <div className="input-label">Problem</div>
                    <input className="input-text" type="text" name="Problem" value={problem} onChange={(e)=>setproblem(e.target.value)} required placeholder="Problem"/>

                    <div className="input-label">SDG</div>
                    <select value={sdg} name="SDG" onChange={(e)=> setsdg(e.target.value)}>
                            <option value="None">None</option>
                            <option value="sdg1">SDG 1</option>
                            <option value="sdg2">SDG 2</option>
                            <option value="sdg3">SDG 3</option>
                            <option value="sdg4">SDG 4</option>
                            <option value="sdg5">SDG 5</option>
                            <option value="sdg6">SDG 6</option>
                            <option value="sdg7">SDG 7</option>
                            <option value="sdg8">SDG 8</option>
                            <option value="sdg9">SDG 9</option>
                            <option value="sdg10">SDG 10</option>
                            <option value="sdg11">SDG 11</option>
                            <option value="sdg12">SDG 12</option>
                            <option value="sdg13">SDG 13</option>
                            <option value="sdg14">SDG 14</option>
                            <option value="sdg15">SDG 15</option>
                            <option value="sdg16">SDG 16</option>
                            <option value="sdg17">SDG 17</option>
                    </select>

                    <div className="input-label">Solution of the problem</div>
                    <textarea className="input-text" name="Solution" value={solution} onChange={(e)=> setsolution(e.target.value)}required placeholder="Describe the Solution of the Problem"></textarea>

                    {/* <div className="input-label">Upload files here</div>
                    <input type="file" value={file} name="File" onChange={(e)=>setfile(e.target.value)}/> */}

                    <button type="submit">Submit</button>
            </form>

            <div className="copyright">&copy; Open Ideas 2025. All Rights Reserved.</div>
        </main>
    </>
);
}
