import React from 'react'
import './Home.css'
import '../../App'

import {posts} from '../../../posts.json'
import {categories} from '../../../posts.json'

export default function Home() {


const postest3 = posts.slice(0,3).map((item)=>item)





return (
<>
    {/* section-1 */}
    <section className='d-flex justify-content-center align-items-center text-center text-light grid-section'>
        <div className='container'>
            {/* 1 */}
            <div className='my-5 py-1 pb-2 rounded-5 m-auto'><span className='fs-16 bg-orang-light rounded-5 py-1 px-3 d-inline-flex align-items-center gap-2'><span className='pulseDot'></span> مرحباً بك في عدسة</span></div>

            {/* 2 h1 */}
            <div><h1 className='display-1 fw-bold'>اكتشف <span className='orang-color'>فن</span></h1></div>
            <div><h1 className='display-1 fw-bold'>التصوير الفوتوغرافي</h1></div>
            {/* 3 p */}
            <div className='py-4'><p className='text-secondary h4'>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير</p></div>
            {/* 4 button */}
            <div className='d-flex justify-content-center py-3 mb-5'>
                <div className='ms-3 bg-orang rounded-5 py-3 px-5 hoverI '><a href=""> استكشف المقالات<i className='fa-solid fa-arrow-left me-3 '></i></a></div>
                <div className=' rounded-5 py-2 px-4 d-flex justify-contect-center align-items-center activebtn'><a href=""><i className='fas fa-exclamation-circle ms-2'></i>اعرف المزيد </a></div>
            </div>
            {/* 4 button */}
            <div className='row gy-4 my-5 w-50 m-auto'>
                <div className='col-6 col-lg-3 '>
                    <div className='shadow  hover-up bg-gray rounded-4 bg-gray-tran'>
                        <i className='fs-5 pt-4 orang-color fas fa-book'></i>
                        <p className='color-orang mb-1 fs-3 fw-bold'>+50</p>
                        <p className='text-secondary pb-2'>مقالة</p>
                    </div>
                </div>
                <div className='col-6 col-lg-3'>
                    <div className='shadow  hover-up bg-gray rounded-4 bg-gray-tran'>
                        <i className='fs-5 pt-4 orang-color fas fa-users'></i>
                        <p className='color-orang mb-1 fs-3 fw-bold'>+10ألف</p>
                        <p className='text-secondary pb-2'>قارئ</p>
                    </div>
                </div>
                <div className='col-6 col-lg-3'>
                    <div className='shadow  hover-up bg-gray rounded-4 bg-gray-tran'>
                        <i className='fs-5 pt-4 orang-color fas fa-folder-open'></i>
                        <p className='color-orang mb-1 fs-3 fw-bold'>4</p>
                        <p className='text-secondary pb-2'>تصنيفات</p>
                    </div>
                </div>
                <div className='col-6 col-lg-3'>
                    <div className='shadow  hover-up bg-gray rounded-4 bg-gray-tran'>
                        <i className='fs-5 pt-4 orang-color fa-solid fa-pen-nib'></i>
                        <p className='color-orang mb-1 fs-3 fw-bold'>6</p>
                        <p className='text-secondary pb-2'>كاتب</p>
                    </div>
                </div>
            </div>
        </div>
    </section>


    {/* secion 2 */}
    <section className='by-5 bg-color text-light backLinear pb-5'>
    <div className="container">
        <div className='d-flex justify-content-between pt-5'>
            <div className='p-3'>
                <span className='border border-secondary rounded-4 py-1 px-4'> <i className='fa-solid fa-point'></i> مميز</span>
                <h2 className='display-4 fw-bold py-2'>مقالات مختارة</h2>
                <p className='text-secondary fs-5'>محتوى منتقى لبدء رحلة تعلمك</p>
            </div>
            <div className='d-flex align-items-end arrow-hover'><a className='bg-orang  rounded-3 py-2 px-4 d-flex justify-contect-center align-items-center' href="/blog"> عرض الكل <i className='me-2 fa-solid fa-arrow-left x'></i></a></div>
        </div>

    {/* article */}
    
    {postest3.map((item)=>{

        return <article className=' mt-5 d-flex border-hover overflow-hidden rounded-4 orang-color-hover image-hover bg-gray shadow arrow-hover'>

        <div className="row">

        <div className="col-md-6">
            {/* image */}
            <figure className='position-relative backGimg mb-0 w-h overflow-hidden'>
                <div className='position-absolute span-z'><span className='d-flex justify-content-center align-items-center bg-or-linear border border-secondary py-1 px-3 rounded-5'> <i className='fas fa-star fs4 mt-1 ms-1'></i>مميز </span></div>
                <div className='backGimg img postion-relative'><img src={item.image} alt="" /></div>
            </figure>
        </div>

            <div className="col-md-6 ">
            {/* image contact */}
            <div className='w-100 pt-5 px-5'>
                <span className='ms-3 bg-orang-light py-1 px-3 rounded-5 color-orang'>{item.category}</span>
                <span className='text-secondary'><i className='fas fa-clock'></i>{item.readTime}</span>
                <h2 className='w-100 h3 my-4'>{item.title}</h2>
                <p className='text-secondary mb-3'>{item.excerpt}</p>
                <div className='d-flex justify-content-between mt-5'>
                    <div className='d-flex'>
                        <div className='w-20 ms-2 d-flex justify-content-center align-items-center '>
                            <img src={item.author.avatar} className='w-100 rounded-circle' alt="" />
                        </div>
                        <div className=''>
                            <p className='mb-0 fs8 mt-3 fw-bold '>{item.author.name}</p>
                            <p className='fs8 text-secondary'> {item.author.role} </p>
                        </div>
                    </div>
                    <div className='single-line fs-sm d-flex align-items-center color-orang '><span className=''>اقرأ المقال <i className='fas fa-arrow-left x'></i> </span></div>
                </div>
            </div>
            </div>

</div>
        </article>

    })}

</div>





    </section>



    {/* section-3 */}
    <section className='bg-color  py-5 border-gray'>
        <div className="container">
        <div className='pt-5 text-center'><span className='border rounded-5 py-1 px-2 text-light'>التصنيفات</span></div>
        <div className='py-2 text-light text-center'><h2 className='display-3 fw-bold'>استكشف حسب الموضوع</h2></div>
        <div><p className='text-secondary fs-4 text-center'>اعثر على محتوى مصمم حسب اهتماماتك</p></div>

    <div className='py-5'>
        
            <div className="row gy-4">

              
                {categories.map((item)=>{
                  return <div className='col-6 col-md-3'>
                    <a href="">
                        <div className='d-flex justify-content-between shadow border  rounded-4 py-3 px-3 hover-move-border'>
                            <div>
                                    <div className=''><i className='fa-solid fa-sun px-2 py-3 rounded-3 w-100 mb-3 bg-orang-light color-orang'></i></div>
                                    <div><h3 className='h4'> {item.name} </h3></div>
                                    <div><p className='text-secondary h6'>{item.count} مقالة</p></div>
                            </div>
                            <div className='align-self-center parent'><i className='fas fa-arrow-left i-hover'></i></div>
                        </div>
                    </a>
                </div>
                })}


                
            </div>




       
    </div>
    </div>

    </section>


    {/* section-4 */}
        <section className="py-5 position-relative gradient-side overflow-hidden">

      {/* gradient */}
      <div className="gradient-side"></div>

      <div className="container position-relative">

        {/* header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end mb-5 gap-3">

          <div>
            <span className="section-label rounded-5 px-3 py-1">
              <span className="pulseDot"></span>
              الأحدث
            </span>

            <h2 className="text-white fw-bold mt-2">أحدث المقالات</h2>
            <p className="text-secondary">
              محتوى جديد طازج من المطبعة
            </p>
          </div>

          <a href="/blog" className="view-all">
            عرض جميع المقالات
            <i className="fas fa-arrow-left ms-2"></i>
          </a>

        </div>

        {/* cards */}
        <div className="row g-4 ">

          {posts.slice(1,4).map((item) => (

            <div className="col-md-6 col-lg-4" key={item.id}>

              <article className="post-card">

                <div className="img-wrapper ">

                  <img src={item.image} alt={item.title} />

                  <div className="img-overlay"></div>

                  <span className="badge-category">
                    {item.category}
                  </span>

                </div>

                <div className="p-4">

                  <div className="meta">

                    <span>
                      <i className="fa-solid fa-clock ms-1"></i>
                      {item.readTime}
                    </span>

                    <span className="dot"></span>

                    <span>{item.date}</span>

                  </div>

                  <h5 className="post-title">
                    {item.title}
                  </h5>

                  <p className="post-desc">
                    {item.content}
                  </p>

                  <div className="post-footer">

                    <div className="author">

                      <img src={item.author.avatar} alt="" />

                      <div>
                        <p>{item.author.name}</p>
                        <small>{item.author.role}</small>
                      </div>

                    </div>

                    <div className="arrow-btn">
                      <i className="fas fa-angle-left"></i>
                    </div>

                  </div>

                </div>

              </article>

            </div>

          ))}

        </div>

      </div>

    </section>


    {/* section-5 */}
        <section className="newsletter-section position-relative overflow-hidden">

      {/* glow background */}
      <div className="newsletter-glow"></div>

      <div className="container">

        <div className="newsletter-box text-center mx-auto">

          <div className="icon-box mx-auto mb-4">
            <i className="fa-regular fa-envelope"></i>
          </div>

          <h2 className="newsletter-title">
            اشترك في <span className="gradient-text">نشرتنا الإخبارية</span>
          </h2>

          <p className="newsletter-desc">
            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
          </p>

          <form className="newsletter-form">

            <input 
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              required
            />

            <button type="submit">
              اشترك الآن
            </button>

          </form>

          <div className="newsletter-footer">

            <div className="users">

              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face" alt="" />
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face" alt="" />
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" alt="" />

              <span>
                انضم لـ <strong>+10,000</strong> مصور
              </span>

            </div>

            <div className="footer-info">
              <span>بدون إزعاج</span>
              <span>•</span>
              <span>إلغاء الاشتراك في أي وقت</span>
            </div>

          </div>

        </div>

      </div>

    </section>

</>
)
}
