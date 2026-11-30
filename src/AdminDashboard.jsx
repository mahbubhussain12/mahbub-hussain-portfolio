import React, { useState } from "react";
import {
  LayoutDashboard, UserRound, Images, Award, BriefcaseBusiness, Contact,
  Settings, LogOut, Menu, X, Plus, Trash2, Eye, TrendingUp, Globe,
  Image as ImageIcon, ChevronRight, Search, Bell, Save, UploadCloud,
  Video, Link as LinkIcon, Loader2
} from "lucide-react";

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

function detectLinkType(value) {
  const link = value.trim().toLowerCase();
  if (link.includes("youtube.com") || link.includes("youtu.be")) return "youtube";
  if (link.includes("facebook.com") || link.includes("fb.watch")) return "facebook";
  if (/\.(mp4|webm|mov|m4v)(\?.*)?$/.test(link)) return "video";
  return "image";
}
export default function AdminDashboard({ visits = 0, projects = [], onSignOut = () => {}, onAddProject = () => {}, onDeleteProject = () => {}, onSaveProfileImage = async () => {} }) {
  const [active, setActive] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [title, setTitle] = useState("");
const [category, setCategory] = useState("Motion Graphics");
const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [search, setSearch] = useState("");
  const [mode, setMode] = useState("upload");
  const [file, setFile] = useState(null);
const [thumbnailFile, setThumbnailFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
const [profileFile, setProfileFile] = useState(null);
const [profileImage, setProfileImage] = useState(localStorage.getItem("mh_profile_image") || "");
const [profileUploading, setProfileUploading] = useState(false);

  const menu = [
    { name: "Overview", icon: LayoutDashboard }, { name: "Profile", icon: UserRound },
    { name: "Portfolio", icon: Images }, { name: "Skills", icon: Award },
    { name: "Services", icon: BriefcaseBusiness }, { name: "Contact", icon: Contact },
    { name: "Settings", icon: Settings }
  ];
  const sectionTitle = { Overview: "Dashboard Overview", Profile: "Profile Management", Portfolio: "Portfolio Management", Skills: "Skills Management", Services: "Services Management", Contact: "Contact Information", Settings: "Website Settings" };

  const resetForm = () => {
   setTitle("");
setUrl("");
setFile(null);
setThumbnailFile(null);

const thumbnailInput = document.getElementById("mh-thumbnail-file");
if (thumbnailInput) thumbnailInput.value = "";
setCategory("Motion Graphics");
setDescription("");
setError("");    const input = document.getElementById("mh-upload-file");
    if (input) input.value = "";
  };

  const addLink = () => {
    if (!title.trim() || !url.trim()) return setError("প্রজেক্টের নাম এবং লিংক—দুটিই লিখুন।");
    onAddProject(
  title.trim(),
  url.trim(),
  detectLinkType(url),
  category,
  description.trim()
);
    resetForm();
  };

  const uploadFile = async () => {
    if (!title.trim() || !file) return setError("প্রজেক্টের নাম লিখুন এবং একটি ছবি বা ভিডিও নির্বাচন করুন।");
    if (!CLOUD_NAME || !UPLOAD_PRESET) return setError("Cloudinary সেটিংস পাওয়া যায়নি। .env.local ফাইল পরীক্ষা করে Vite সার্ভার Restart করুন।");
    const isVideo = file.type.startsWith("video/");
    const isImage = file.type.startsWith("image/");
    if (!isVideo && !isImage) return setError("শুধু ছবি অথবা ভিডিও ফাইল নির্বাচন করুন।");
    const limit = isVideo ? 100 * 1024 * 1024 : 15 * 1024 * 1024;
    if (file.size > limit) return setError(isVideo ? "ভিডিওর সর্বোচ্চ সাইজ ১০০ MB।" : "ছবির সর্বোচ্চ সাইজ ১৫ MB।");
    setUploading(true); setError("");
    try {
if (thumbnailFile) {
  if (!thumbnailFile.type.startsWith("image/")) {
    throw new Error("Thumbnail হিসেবে একটি ছবি নির্বাচন করুন।");
  }

  if (thumbnailFile.size > 15 * 1024 * 1024) {
    throw new Error("Thumbnail ছবির সর্বোচ্চ সাইজ ১৫ MB।");
  }
}      
const resourceType = isVideo ? "video" : "image";
      const data = new FormData();
      data.append("file", file);
      data.append("upload_preset", UPLOAD_PRESET);
      data.append("folder", "mh-portfolio");
      const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${resourceType}/upload`, { method: "POST", body: data });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error?.message || "Cloudinary upload failed.");
let thumbnailUrl = "";

if (isVideo && thumbnailFile) {
  const thumbData = new FormData();
  thumbData.append("file", thumbnailFile);
  thumbData.append("upload_preset", UPLOAD_PRESET);
  thumbData.append("folder", "mh-portfolio-thumbnails");

  const thumbResponse = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: "POST", body: thumbData }
  );

  const thumbResult = await thumbResponse.json();

  if (!thumbResponse.ok) {
    throw new Error(thumbResult.error?.message || "Thumbnail upload failed.");
  }

  thumbnailUrl = thumbResult.secure_url;
}
     onAddProject(
  title.trim(),
  result.secure_url,
  resourceType,
  category,
  description.trim(),
  thumbnailUrl
);      resetForm();
    } catch (err) {
      setError(err.message || "আপলোড করা যায়নি। আবার চেষ্টা করুন।");
    } finally { setUploading(false); }
  };

const uploadProfilePhoto = async () => {
  if (!profileFile) {
    setError("প্রথমে একটি ছবি নির্বাচন করুন।");
    return;
  }

  if (!CLOUD_NAME || !UPLOAD_PRESET) {
    setError("Cloudinary সেটিংস পাওয়া যায়নি।");
    return;
  }

  setProfileUploading(true);
  setError("");

  try {
    const data = new FormData();
    data.append("file", profileFile);
    data.append("upload_preset", UPLOAD_PRESET);
    data.append("folder", "mh-profile");

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
      {
        method: "POST",
        body: data
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error?.message || "Upload failed.");
    }

    setProfileImage(result.secure_url);
    await onSaveProfileImage(result.secure_url);    setProfileFile(null);

    alert("Profile Photo uploaded successfully!");
  } catch (err) {
    setError(err.message || "ছবি আপলোড করা যায়নি।");
  } finally {
    setProfileUploading(false);
  }
};
const filtered = projects.filter(p => (p.title || "").toLowerCase().includes(search.toLowerCase()));  
  return (
    <div className="mh-admin">
      <style>{`
        .mh-admin{min-height:100vh;background:#090909;color:#f5f1e8;font-family:Arial,sans-serif;display:flex}.mh-sidebar{width:255px;background:#101010;border-right:1px solid #292318;padding:25px 17px;display:flex;flex-direction:column;flex-shrink:0}.mh-brand{display:flex;align-items:center;gap:12px;padding:0 10px 28px;border-bottom:1px solid #292318}.mh-brand-logo{width:43px;height:43px;border-radius:12px;background:linear-gradient(135deg,#f1d28a,#a87824);color:#111;display:grid;place-items:center;font-weight:900;font-size:19px}.mh-brand strong{display:block;color:#e5bd6c;font-size:16px;letter-spacing:1px}.mh-brand small{color:#888;font-size:10px;letter-spacing:2px}.mh-menu-label{font-size:10px;color:#777;letter-spacing:2px;padding:25px 12px 12px}.mh-nav{display:flex;align-items:center;gap:12px;padding:12px;border:0;border-radius:9px;background:transparent;color:#aaa;text-align:left;width:100%;cursor:pointer;margin:3px 0;font-size:13px}.mh-nav:hover,.mh-nav.active{background:#292216;color:#e8c579}.mh-nav.active{border:1px solid #554321}.mh-sidebar-bottom{margin-top:auto;border-top:1px solid #292318;padding-top:17px}.mh-main{flex:1;min-width:0;padding:28px 34px}.mh-topbar{display:flex;align-items:center;justify-content:space-between;gap:15px;border-bottom:1px solid #292318;padding-bottom:22px;margin-bottom:28px}.mh-topbar h1{font-size:24px;margin:0 0 7px;color:#f3d18a}.mh-muted{color:#898989;font-size:12px}.mh-top-actions{display:flex;align-items:center;gap:12px}.mh-icon-btn{background:#171717;border:1px solid #30291d;color:#d9b96f;padding:10px;border-radius:9px;cursor:pointer}.mh-mobile-menu{display:none}.mh-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px;margin-bottom:24px}.mh-stat,.mh-panel{background:#111;border:1px solid #30291d;border-radius:13px;padding:20px}.mh-stat-top{display:flex;align-items:center;justify-content:space-between;color:#aaa;font-size:12px}.mh-stat-icon{color:#d7b66e;background:#282116;padding:9px;border-radius:9px}.mh-stat h2{font-size:27px;margin:17px 0 5px;color:#f3d18a}.mh-stat small{color:#777;font-size:11px}.mh-content-grid{display:grid;grid-template-columns:1.5fr 1fr;gap:17px}.mh-panel h3{margin:0 0 17px;font-size:15px;color:#e8c579}.mh-panel p{color:#999;font-size:13px;line-height:1.7}.mh-quick-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.mh-quick{background:#191711;border:1px solid #3b3020;color:#e5c47c;padding:15px;border-radius:9px;text-align:left;cursor:pointer}.mh-quick span{display:block;color:#999;font-size:11px;margin-top:8px}.mh-field{display:block;width:100%;box-sizing:border-box;background:#090909;border:1px solid #393126;border-radius:8px;color:#eee;padding:12px;margin:8px 0 15px;outline:none}.mh-field:focus{border-color:#c39a4d}.mh-label{font-size:12px;color:#cbb47f}.mh-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:15px}.mh-primary{display:inline-flex;align-items:center;gap:8px;background:#c39a4d;color:#111;border:0;border-radius:8px;padding:11px 16px;font-weight:bold;cursor:pointer}.mh-primary:disabled{opacity:.55;cursor:not-allowed}.mh-project{display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid #30291d;padding:13px 0}.mh-project-name{font-size:13px;color:#eee;overflow-wrap:anywhere}.mh-project-url{font-size:11px;color:#888;overflow-wrap:anywhere;margin-top:5px}.mh-delete{background:#2a1714;color:#e98b79;border:1px solid #593027;padding:8px;border-radius:7px;cursor:pointer}.mh-empty{padding:25px;text-align:center;color:#888;font-size:13px}.mh-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:18px 0}.mh-tab{background:#171717;color:#aaa;border:1px solid #393126;padding:10px 13px;border-radius:8px;cursor:pointer}.mh-tab.active{background:#292216;color:#e8c579;border-color:#8a6b35}.mh-error{color:#ff9b89;font-size:12px;margin:12px 0}.mh-help{font-size:11px;color:#858585;margin:-7px 0 14px}.mh-mobile-overlay{display:none}@media(max-width:950px){.mh-grid{grid-template-columns:repeat(2,1fr)}.mh-content-grid{grid-template-columns:1fr}.mh-main{padding:22px}}@media(max-width:650px){.mh-sidebar{position:fixed;z-index:20;top:0;bottom:0;left:0;transform:translateX(-105%);transition:.25s;width:250px}.mh-sidebar.open{transform:translateX(0)}.mh-mobile-overlay.show{display:block;position:fixed;inset:0;background:#000a;z-index:19}.mh-mobile-menu{display:inline-flex}.mh-main{padding:18px 14px}.mh-topbar h1{font-size:19px}.mh-topbar{align-items:flex-start}.mh-grid{gap:9px}.mh-stat{padding:13px}.mh-stat h2{font-size:22px}.mh-stat-top{font-size:10px}.mh-form-grid{grid-template-columns:1fr}}
      `}</style>
      <div className={`mh-mobile-overlay ${sidebarOpen ? "show" : ""}`} onClick={() => setSidebarOpen(false)} />
      <aside className={`mh-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="mh-brand"><div className="mh-brand-logo">MH</div><div><strong>MH ADMIN</strong><small>CONTROL CENTER</small></div><button className="mh-icon-btn mh-mobile-menu" style={{marginLeft:"auto"}} onClick={() => setSidebarOpen(false)}><X size={17}/></button></div>
        <div className="mh-menu-label">MAIN MENU</div>
        {menu.map(({name,icon:Icon}) => <button key={name} className={`mh-nav ${active===name?"active":""}`} onClick={() => {setActive(name);setSidebarOpen(false);}}><Icon size={17}/>{name}{active===name&&<ChevronRight size={15} style={{marginLeft:"auto"}}/>}</button>)}
        <div className="mh-sidebar-bottom"><button className="mh-nav" onClick={onSignOut}><LogOut size={17}/>Sign Out</button><p className="mh-muted" style={{padding:"0 12px"}}>MH Portfolio · Admin Panel</p></div>
      </aside>
      <main className="mh-main">
        <header className="mh-topbar"><div style={{display:"flex",gap:12,alignItems:"center"}}><button className="mh-icon-btn mh-mobile-menu" onClick={() => setSidebarOpen(true)}><Menu size={19}/></button><div><h1>{sectionTitle[active]}</h1><div className="mh-muted">Welcome back, Mahbub Hussain. Manage your website here.</div></div></div><div className="mh-top-actions"><button className="mh-icon-btn" title="Website" onClick={() => window.open("/","_blank")}><Globe size={17}/></button><button className="mh-icon-btn" title="Notifications"><Bell size={17}/></button></div></header>
        {active==="Overview"&&<><div className="mh-grid"><div className="mh-stat"><div className="mh-stat-top">Website Visits<span className="mh-stat-icon"><Eye size={17}/></span></div><h2>{visits}</h2><small>Local preview visits</small></div><div className="mh-stat"><div className="mh-stat-top">Portfolio Items<span className="mh-stat-icon"><Images size={17}/></span></div><h2>{projects.length}</h2><small>Projects currently listed</small></div><div className="mh-stat"><div className="mh-stat-top">Website Status<span className="mh-stat-icon"><Globe size={17}/></span></div><h2 style={{fontSize:20}}>Active</h2><small>Admin panel is available</small></div><div className="mh-stat"><div className="mh-stat-top">Growth<span className="mh-stat-icon"><TrendingUp size={17}/></span></div><h2 style={{fontSize:20}}>MH</h2><small>Personal portfolio</small></div></div><div className="mh-content-grid"><section className="mh-panel"><h3>Welcome to MH Admin Console</h3><p>এখান থেকে তোমার ব্যক্তিগত ওয়েবসাইটের বিভিন্ন তথ্য ও কনটেন্ট পরিচালনা করতে পারবে। বাম পাশের মেনু থেকে একটি বিভাগ নির্বাচন করো।</p><p>তোমার ওয়েবসাইটের মূল Black & Gold ডিজাইন অপরিবর্তিত রাখার জন্য Dashboard আলাদা রাখা হয়েছে।</p></section><section className="mh-panel"><h3>Quick Actions</h3><div className="mh-quick-grid">{["Profile","Portfolio","Skills","Services"].map(item=><button className="mh-quick" key={item} onClick={()=>setActive(item)}>{item}<span>Manage {item.toLowerCase()} <ChevronRight size={12}/></span></button>)}</div></section></div></>}
        
{active==="Profile"&&<section className="mh-panel">
  <h3><UserRound size={17}/> Profile Information</h3>
  <p>তোমার ব্যক্তিগত পরিচিতি ও প্রোফাইল ছবি পরিচালনা করো।</p>

  <label className="mh-label">Full Name</label>
  <input className="mh-field" defaultValue="Mahbub Hussain"/>

  <label className="mh-label">Professional Title</label>
  <input className="mh-field" defaultValue="Digital Service Provider & Motion Graphics Designer"/>

  <label className="mh-label">About Me</label>
  <textarea className="mh-field" rows="5" placeholder="Write your profile introduction..."/>

  <label className="mh-label">Profile Photo - Computer Upload</label>

  {profileImage && (
    <div style={{margin:"15px 0"}}>
      <img src={profileImage} alt="Profile Preview" style={{
        width:120,height:120,objectFit:"cover",
        borderRadius:"50%",border:"3px solid #c39a4d"
      }}/>
    </div>
  )}

  <input
    className="mh-field"
    type="file"
    accept="image/*"
    onChange={e=>setProfileFile(e.target.files?.[0]||null)}
  />

  {profileFile && <p className="mh-muted">Selected: {profileFile.name}</p>}

  <button
    className="mh-primary"
    onClick={uploadProfilePhoto}
    disabled={profileUploading}
  >
    {profileUploading
      ? <><Loader2 size={16}/> Uploading...</>
      : <><UploadCloud size={16}/> Upload Profile Photo</>}
  </button>

  {error && <div className="mh-error">{error}</div>}
</section>}
        {active==="Portfolio"&&<section className="mh-panel"><h3><Images size={17}/> Add Portfolio Project</h3><p>কম্পিউটার থেকে সরাসরি ছবি/ভিডিও আপলোড করুন অথবা মিডিয়ার লিংক যোগ করুন।</p><label className="mh-label">Project Title</label><input className="mh-field" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Enter project title"/> <label className="mh-label">Project Category</label>
<select
  className="mh-field"
  value={category}
  onChange={e => setCategory(e.target.value)}
>
  <option value="Motion Graphics">Motion Graphics</option>
  <option value="Marketing Video">Marketing Video</option>
  <option value="Graphic Design">Graphic Design</option>
  <option value="Other">Other</option>
</select>

<label className="mh-label">Project Description</label>
<textarea
  className="mh-field"
  rows="3"
  value={description}
  onChange={e => setDescription(e.target.value)}
  placeholder="Write a short description of this project..."
/><div className="mh-tabs"><button className={`mh-tab ${mode==="upload"?"active":""}`} onClick={()=>{setMode("upload");setError("");}}><UploadCloud size={15}/> Direct Upload</button><button className={`mh-tab ${mode==="link"?"active":""}`} onClick={()=>{setMode("link");setError("");}}><LinkIcon size={15}/> Paste Link</button></div>
          {mode==="upload"?<><label className="mh-label">Select Image or Video</label><input id="mh-upload-file" className="mh-field" type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/quicktime,video/webm" onChange={e=>setFile(e.target.files?.[0]||null)}/><div className="mh-help">ছবি: সর্বোচ্চ ১৫ MB · ভিডিও: সর্বোচ্চ ১০০ MB · JPG, PNG, WEBP, MP4, MOV, WEBM</div>{file&&<div className="mh-muted">Selected: {file.name} ({(file.size/1048576).toFixed(2)} MB)</div>}
{file?.type.startsWith("video/") && (
  <>
    <label className="mh-label">Video Thumbnail (Optional)</label>
    <input
      id="mh-thumbnail-file"
      className="mh-field"
      type="file"
      accept="image/jpeg,image/png,image/webp"
      onChange={e => setThumbnailFile(e.target.files?.[0] || null)}
    />
    <div className="mh-help">
      ভিডিওর জন্য আলাদা Thumbnail ছবি নির্বাচন করুন। সর্বোচ্চ ১৫ MB।
    </div>
    {thumbnailFile && (
      <div className="mh-muted">Thumbnail: {thumbnailFile.name}</div>
    )}
  </>
)}
<button className="mh-primary" onClick={uploadFile} disabled={uploading}>{uploading?<><Loader2 size={16}/> Uploading...</>:<><UploadCloud size={16}/> Upload & Add Project</>}</button></>:<><label className="mh-label">Image / Video / YouTube / Facebook URL</label><input className="mh-field" value={url} onChange={e=>setUrl(e.target.value)} placeholder="Paste your media link here"/><div className="mh-help">YouTube ও সমর্থিত Facebook লিংক Embed হিসেবে দেখানোর জন্য মূল Portfolio display-ও আপডেট করতে হবে।</div><button className="mh-primary" onClick={addLink}><Plus size={16}/> Add Link Project</button></>}
          {error&&<div className="mh-error">{error}</div>}<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,marginTop:28,marginBottom:12,flexWrap:"wrap"}}><h3 style={{margin:0}}>Your Projects ({projects.length})</h3><div style={{position:"relative"}}><Search size={14} style={{position:"absolute",left:10,top:12,color:"#888"}}/><input className="mh-field" style={{margin:0,paddingLeft:30,width:160}} placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)}/></div></div>
          {filtered.length===0?<div className="mh-empty"><ImageIcon size={25}/><p>No portfolio projects found.</p></div>:filtered.map((p,i)=><div className="mh-project" key={p.id||i}><div style={{minWidth:0}}><div className="mh-project-name">{p.title||"Untitled Project"}</div><div className="mh-project-url">{p.url}</div></div><button className="mh-delete" onClick={()=>onDeleteProject(p.id)} title="Delete project"><Trash2 size={16}/></button></div>)}
        </section>}
        {active==="Skills"&&<section className="mh-panel"><h3><Award size={17}/> Skills Management</h3><p>তোমার দক্ষতাগুলো এখানে পরিচালনা করা হবে।</p>{["Microsoft Word","Microsoft Excel","Motion Graphics Video","Facebook Monetization Setup","Online Digital Services"].map(s=><div className="mh-project" key={s}><span className="mh-project-name">{s}</span><span className="mh-muted">Existing skill</span></div>)}<p>দক্ষতা যোগ, সম্পাদনা ও মুছে ফেলার সুবিধা পরবর্তী ধাপে যুক্ত হবে।</p></section>}
        {active==="Services"&&<section className="mh-panel"><h3><BriefcaseBusiness size={17}/> Services Management</h3><p>তোমার ওয়েবসাইটে যেসব সার্ভিস দেখাবে সেগুলো এই বিভাগ থেকে পরিচালনা করা হবে।</p><div className="mh-empty"><BriefcaseBusiness size={25}/><p>Service editor will be connected in a later step.</p></div></section>}
        {active==="Contact"&&<section className="mh-panel"><h3><Contact size={17}/> Contact & Social Links</h3><div className="mh-form-grid"><div><label className="mh-label">Email</label><input className="mh-field" defaultValue="Hussainmahbub1187@gmail.com"/></div><div><label className="mh-label">WhatsApp</label><input className="mh-field" defaultValue="+8801780833658"/></div><div><label className="mh-label">Facebook URL</label><input className="mh-field" defaultValue="https://www.facebook.com/Mahbubhussainmahbub58"/></div><div><label className="mh-label">Instagram URL</label><input className="mh-field" defaultValue="https://www.instagram.com/mahbubhussain0/"/></div><div><label className="mh-label">YouTube URL</label><input className="mh-field" defaultValue="https://www.youtube.com/@Mahbubhussainkng"/></div></div><button className="mh-primary" onClick={()=>alert("Contact saving will be connected in a later step.")}><Save size={16}/> Save Contact Details</button></section>}
        {active==="Settings"&&<section className="mh-panel"><h3><Settings size={17}/> Website Settings</h3><div className="mh-project"><div><div className="mh-project-name">Language</div><div className="mh-muted">Bangla and English</div></div><Globe size={18}/></div><div className="mh-project"><div><div className="mh-project-name">Website Theme</div><div className="mh-muted">Black & Gold · Dark / Light</div></div><Settings size={18}/></div><div className="mh-project"><div><div className="mh-project-name">SEO Settings</div><div className="mh-muted">Website title and description</div></div><TrendingUp size={18}/></div><p>এই সেটিংসগুলো পরবর্তী ধাপে সংযুক্ত করা হবে।</p></section>}
        <footer className="mh-muted" style={{textAlign:"center",padding:"30px 0 10px"}}>© {new Date().getFullYear()} MH Admin Console · Black & Gold Edition</footer>
      </main>
    </div>
  );
}
