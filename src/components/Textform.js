import { useState } from "react";

export default function Textform({ text, setText }) {

    return (
        <div>
            <textarea
                className="form-control"
                rows="5"
                value={text}
                onChange={(e) => setText(e.target.value)} // update text as user types
            ></textarea>
        </div>
    );

}