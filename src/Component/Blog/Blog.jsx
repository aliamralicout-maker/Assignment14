

import style from '../Blog/Blog.module.css'


import {posts} from '../../../posts.json'
import {categories} from '../../../posts.json'

import React, { useState } from 'react'



export default function Blog() {

    const [active, setActive] = useState(1);
    const [activeBtn, setActiveBtn] = useState(1);
    const [selectedCategory, setSelectedCategory] = useState("جميع المقالات");

    const [resultNAme , setResultNAme] = useState(' ');


    const selectedCategoryColor = categories.find((cat) => cat.name === selectedCategory)?.color || "white"; 

    const filteredPosts = selectedCategory === "جميع المقالات" ? posts  : posts.filter(post => post.category === selectedCategory);


    const [activeCard, setActiveCard] = useState(null);


return (
    <>
    
    {!activeCard && (
    <>
        <section id='blog' className={` ${style.gridSection} ${style.pTop}`}>
            <div className="container">
                <div className='m-auto text-white text-center '><span className={`bg-orang-light px-3 py-1 rounded-5 ${style.colorOrang}`}> <i className={`fa-solid fa-book  ${style.colorOrang}`}></i> مدونتنا </span> <span className='pulseDot'></span> </div>
                <div className={`text-center py-2 ${style.fsLg} text-white`}><h1 className={` ${style.fsLg}`}>استكشف <span className={`${style.colorOrang}`}>مقالاتنا</span></h1></div>
                <div className='text-secondary text-center h5'><p>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p></div>
            </div>
        </section>



        <section className={`${style.bgGray} ${style.borderBtton} py-5`}>
            <div className="container">
            <div className="row align-items-center gy-2">

<div className="col-12 col-md-4">
  <div className="py-3 ">
    <div className="position-relative mx-auto">
      <input
        type="text"
        placeholder="ابحث في المقالات..."
        className={`form-control pe-5 border-0 ${style.bgGrayInput}`}
        onInput={(e)=>{setSelectedCategory(e.target.value)}}
      />
      <span className=" position-absolute top-50 end-0 translate-middle-y me-3 text-secondary">
        <i className="fa-solid fa-search"></i>
      </span>
    </div>
  </div>
</div>



      <div className="col-12 col-md-8">
    <div className={`d-flex flex-wrap justify-content-md-end gap-2`}>
          <button onClick={()=>{setActiveBtn(1);}} className={` ${activeBtn === 1 ? `${style.bgOrangColor} ${style.buttonBg} px-3 rounded-3` : ` ${style.buttonBg} px-3 rounded-3`} `}>جميع المقالات</button>
          <button onClick={(e)=>{setActiveBtn(2);  setSelectedCategory(e.target.innerText);}} className={` ${activeBtn === 2 ? `${style.bgOrangColor} ${style.buttonBg} px-3 rounded-3` : ` ${style.buttonBg} px-3 rounded-3`} `}>إضاءة</button>
          <button onClick={(e)=>{setActiveBtn(3);  setSelectedCategory(e.target.innerText);}} className={` ${activeBtn === 3 ? `${style.bgOrangColor} ${style.buttonBg} px-3 rounded-3` : ` ${style.buttonBg} px-3 rounded-3`} `}>بورتريه</button>
          <button onClick={(e)=>{setActiveBtn(4);  setSelectedCategory(e.target.innerText);}} className={` ${activeBtn === 4 ? `${style.bgOrangColor} ${style.buttonBg} px-3 rounded-3` : ` ${style.buttonBg} px-3 rounded-3`} `}>مناظر طبيعية</button>
          <button onClick={(e)=>{setActiveBtn(5);  setSelectedCategory(e.target.innerText);}} className={` ${activeBtn === 5 ? `${style.bgOrangColor} ${style.buttonBg} px-3 rounded-3` : ` ${style.buttonBg} px-3 rounded-3`} `}>تقنيات</button>
          <button onClick={(e)=>{setActiveBtn(6);  setSelectedCategory(e.target.innerText);}} className={` ${activeBtn === 6 ? `${style.bgOrangColor} ${style.buttonBg} px-3 rounded-3` : ` ${style.buttonBg} px-3 rounded-3`} `}>معدات</button>
        </div>
      </div>

    </div>
  </div>
        </section>



        <section className={`${style.bgGray} py-3`}>
            <div className="container">
            <div className='d-flex justify-content-between'>
                <div className='text-secondary'><p>عرض {posts.length} مقالات في <span  style={{ color: selectedCategoryColor}}>{selectedCategory}</span> </p></div>
                <div className='border py-1 px-1 rounded-4'>
                    <button onClick={()=>{setActive(1)}} className={`btn px-1 py-1 `}> <i className={`fa-solid fa-border-all ${active === 1 ? style.bgOrang : ''}`}></i> </button>
                    <button onClick={()=>{setActive(2)}} className= {`btn px-1 py-1 `}> <i className={`fa-solid fa-bars ${active === 2 ? style.bgOrang : '' }`}></i> </button>
                </div>
            </div>
            </div>
        </section>



        <section className={`${style.bgGray} py-5`}>
            <div className="container">
                <div className='row gy-4'>




                {filteredPosts.map((item)=> 
                

                    <div onClick={() => setActiveCard(item)}  key={item.id} className={`${active === 2 ? `col-12 col-md-6 col-lg-4`: `col-12 col-md-6 col-lg-4`}`}>
                        <div className={`${style.bgCard} ${style.borderDev} shadow  rounded-4 overflow-hidden text-white ${style.imageHover} ${style.hoverOrangeh3} ${style.arrow} ${style.scalBackGround}`}>
                            <figure className={`${style.backGimgAPI}  position-relative overflow-hidden`}> <img src={item.image} alt="" /> <div><span className={`${style.bgGray} ${style.spanZ} ${style.fs12} fw-bold position-absolute top-0 right-0 m-2 px-2 py-1  shadow rounded-5 text-white `}>{item.category}</span></div> </figure>
                            <div className='d-flex py-1 px-3'>
                                <span className={`${style.fs14} ${style.colorgL} ms-5 `}><i className='fa-solid fa-clock ms-2'></i>{item.readTime}</span>
                                <span className={`${style.fs14} ${style.colorgL} `}>{item.date}</span>
                            </div>
                            <div className='py-1 px-3'><h3 className='h6'>{item.title}</h3></div>
                            <div className={`px-3`}><p className={`${style.fs12} ${style.colorgL} ${style.lineClamp} ${style.borderB}`}>{item.content}</p></div>
                                            <div className='d-flex justify-content-between align-items-center px-3'>
                                                <div className='d-flex w-50'>
                                                    <div className={` img w-25 d-flex justify-content-center align-items-center`}>
                                                        <img src={item.author.avatar} className='w-75 rounded-circle ms-2 ' alt="" />
                                                    </div>
                                                    <div className=''>
                                                        <p className='mb-0 mt-3'>{item.author.name}</p>
                                                        <p className='fs-sm text-secondary'>{item.author.role}</p>
                                                    </div>
                                                </div>
                                                <div className={`${style.arrowOrange} single-line color-orang fs-sm `}><i className="fas fa-angle-left x"></i></div>
                                            </div>
                        </div>
                    </div>
                
                
                )}


                </div>
            </div>
        </section>
</>
)}
        
{activeCard && (
    <>
        <section className=" article-section text-white">
            


      {/* HERO */}
    <div className="article-hero position-relative">

 
        <img
        src={activeCard.image}
        className="hero-img"
        alt={activeCard.name}
        />

        <div className="hero-overlay"></div>

        <div className="container hero-content">

   <div className={`d-block text-white mt-4 position-absolute top-0 end-0  shadow py-1 px-3 rounded-5 ${style.op0}`}>
        <span> <a href="/"><i className='fas fa-home'></i> </a></span>
        <span> <i className='fas fa-angle-left'></i> </span>
        <a href="/blog"><span className='px-1'>المدونة</span></a>
        <span> <i className='fas fa-angle-left'></i> </span>
        <span>تقنيات</span>
    </div>

        <span className="badge bg-orange mb-3">
            تقنيات
        </span>

        <h1 className="display-5 fw-bold mb-4">
            {activeCard.title}
        </h1>

        <div className="w-25  d-flex align-items-center ">
            <img
            src={activeCard.image}
            className="author-img"
            alt={activeCard.name}
            />
            <div>
            <h6 className="mb-0">{activeCard.author.name}</h6>
            <small>{activeCard.author.role}</small>
            </div>
        </div>

        </div>
    </div>

      {/* CONTENT */}
    <div className="container py-5">

        <div className="row">

          {/* Article */}
        <div className="col-lg-8 mb-4">

            <div className="highlight-box mb-4">
            {activeCard.excerpt}
            </div>

            <p className={`article-text ${style.lineClamp}`}>
                {activeCard.content}
            </p>

            <h3 className="section-title">قاعدة الأثلاث</h3>
            <p className="article-text">
            قسّم الإطار إلى تسعة أجزاء متساوية وضع العناصر المهمة
                على الخطوط أو التقاطعات.
            </p>

            <h3 className="section-title">الخطوط التوجيهية</h3>
            <p className="article-text">
        استخدم الطرق أو الأنهار لقيادة النظر نحو الهدف.
            </p>
        <div>
            <h2  class="">
  <span class= {`${style.bgOrang} rounded-4 shadow p-1 ms-3`} >
    <i class={`fa-solid fa-camera ${style.colorOrang}`}></i>
  </span>
  فتحة العدسة (Aperture)
</h2>
<p>فتحة العدسة تتحكم في كمية الضوء وعمق الميدان. الأرقام الصغيرة (f/1.4, f/2.8) تعني فتحة أكبر، ضوء أكثر، وخلفية ضبابية. الأرقام الكبيرة (f/11, f/16) تعني حدة أكبر في كل الصورة.

</p>
</div>
<div className='py-5'>
            <h2  class="">
  <span class= {`${style.bgOrang} rounded-4 shadow p-1 ms-3`} >
    <i class={`fa-solid fa-camera ${style.colorOrang}`}></i>
  </span>
  فتحة العدسة (Aperture)
</h2>
<p>فتحة العدسة تتحكم في كمية الضوء وعمق الميدان. الأرقام الصغيرة (f/1.4, f/2.8) تعني فتحة أكبر، ضوء أكثر، وخلفية ضبابية. الأرقام الكبيرة (f/11, f/16) تعني حدة أكبر في كل الصورة.

</p>
        </div>
        <div>
            <h2  class="">
  <span class= {`${style.bgOrang} rounded-4 shadow p-1 ms-3`} >
    <i class={`fa-solid fa-camera ${style.colorOrang}`}></i>
  </span>
  فتحة العدسة (Aperture)
</h2>
<p>فتحة العدسة تتحكم في كمية الضوء وعمق الميدان. الأرقام الصغيرة (f/1.4, f/2.8) تعني فتحة أكبر، ضوء أكثر، وخلفية ضبابية. الأرقام الكبيرة (f/11, f/16) تعني حدة أكبر في كل الصورة.

</p>
        </div>
        </div>

            
            
          {/* SIDEBAR */}
        <div className="col-lg-4">

            <div className="sidebar-card mb-4">
            <h5>محتويات المقال</h5>
            <ul className="list-unstyled">
                <li>قاعدة الأثلاث</li>
                <li>الخطوط التوجيهية</li>
                <li>الإطار داخل الإطار</li>
            </ul>
            </div>

            <div className="sidebar-card">
            <h5>وقت القراءة</h5>
            <p>9 دقائق</p>
            </div>

        </div>

        </div>

    </div>

        </section>


</>
)}

    </>
)


};


