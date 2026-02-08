import React from "react"
import ReactDOM from "react-dom/client"
import "./style.css";

const root = ReactDOM.createRoot(document.getElementById("root"))

function Gallery(props){
  return(
    <div className="images">
      <img src={props.url} alt={props.title} />
      <h3>{props.title}</h3>
      <p>{props.desc}</p>
    </div>
  )
}

var nature = [
  {
    url : "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    title : "Natural sea",
    desc : "natural sea with trees"
  },
  {
    url : "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    title : "Mountain",
    desc : "Beautiful nature scenery"
  },
  {
    url : "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    title : "River",
    desc : "River with snow"
  },
  {
    url : "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05",
    title : "Trees",
    desc : "Natural trees with river"
  },
  {
    url : "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    title : "Natural sea",
    desc : "natural sea with trees"
  },
  {
    url : "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    title : "Mountain",
    desc : "Beautiful nature scenery"
  },
  {
    url : "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    title : "River",
    desc : "River with snow"
  },
  {
    url : "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05",
    title : "Trees",
    desc : "Natural trees with river"
  }
]
root.render(
  <div className="heading">
    <h1> Image Gallery</h1>
    <div className="gallerywrpper">
      {
      nature.map(function(item){
        return<Gallery url={item.url} title={item.title} desc={item.desc}></Gallery>
      })
    }
    </div>
    
    
  </div>
)