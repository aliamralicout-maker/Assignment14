import React from "react";
import Navbar from "../Navbar/Navbar";
import "./About.css";

import {posts} from '../../../posts.json'


export default function About() {

    const author = posts.map((item)=>{
        return item.author;
        
    })

   


  return (
    <>
      {/* section-1 */}
    <section className="about-section position-relative overflow-hidden py-5 gridSection">
        <div className="container">
        <div className="container position-relative text-center">
          <span className="bg-orang-light rounded-5  d-inline-flex align-items-center py-1 px-3 mb-4">
            <span className="dot-pulse ms-2 mt-1"></span>
            <span className="dot-not-anima ms-2 mt-1"></span>
            من نحن
          </span>

          <h1 className="main-title mb-4">
            مهمتنا هي <span className="gradient-text">الإعلام والإلهام</span>
          </h1>

          <p className="description mx-auto mb-5">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
            ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة
            المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>

          <div className="row gy-1 my-5 w-75 m-auto">
            <div className="col-6 col-lg-3 ">
              <div className="shadow hover-up bg-gray rounded-4 bg-gray-tran">
                <i className="fs-5 pt-4 orang-color fas fa-users"></i>
                <p className="color-orang mb-1 fs-3 fw-bold">+2مليون</p>
                <p className="text-secondary pb-2">قارئ شهري</p>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="shadow hover-up bg-gray rounded-4 bg-gray-tran">
                <i className="fs-5 pt-4 orang-color fas fa-newspaper "></i>
                <p className="color-orang mb-1 fs-3 fw-bold">+500</p>
                <p className="text-secondary pb-2">مقالة منشورة</p>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="shadow hover-up bg-gray rounded-4 bg-gray-tran">
                <i className="fs-5 pt-4 orang-color fas fa-pen-nib"></i>
                <p className="color-orang mb-1 fs-3 fw-bold">+50</p>
                <p className="text-secondary pb-2">كاتب خبير</p>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="shadow hover-up bg-gray rounded-4 bg-gray-tran">
                <i className="fs-5 pt-4 orang-color fa-solid fa-folder-open"></i>
                <p className="color-orang mb-1 fs-3 fw-bold">+15</p>
                <p className="text-secondary pb-2">تصنيف</p>
              </div>
            </div>
          </div>
        </div>
        </div>
    </section>

      {/* section-2 */}
    <section className="values-section">
        <div className="container">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="values-header">
            <h2>
              <span></span>
              قيمنا
              <span></span>
            </h2>
            <p>المبادئ التي توجه كل ما نقوم بإنشائه</p>
          </div>
          <div className="values-grid">
            {/* Card 1 */}
            <div className="value-card">
              <div className="hover-bg"></div>
              <i className="fa-solid fa-bullseye"></i>
              <h3>الجودة أولاً</h3>
              <p>محتوى مدروس ومكتوب بخبرة</p>
            </div>
            {/* Card 2 */}
            <div className="value-card">
              <div className="hover-bg"></div>
              <i className="fa-solid fa-bolt"></i>
              <h3>تركيز عملي</h3>
              <p>أمثلة واقعية يمكنك تطبيقها اليوم</p>
            </div>
            {/* Card 3 */}
            <div className="value-card">
              <div className="hover-bg"></div>
              <i className="fa-solid fa-handshake"></i>
              <h3>المجتمع</h3>
              <p>تعلم مع آلاف المصورين</p>
            </div>
            {/* Card 4 */}
            <div className="value-card">
              <div className="hover-bg"></div>
              <i className="fa-solid fa-arrows-rotate"></i>
              <h3>دائماً محدث</h3>
              <p>أحدث الاتجاهات وأفضل الممارسات</p>
            </div>
          </div>
        </div>
        </div>
    </section>

    {/* section-3 */}
    <section className="bg-color py-5">
        <div className="container">
    <div className="text-center mb-16">
      <span className="section-label py-1 px-3 rounded-5 mb-4">فريقنا</span>
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
        تعرف على كتابنا
      </h2>
      <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
        فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.
      </p>
    </div>
    </div>


    <div className="container py-5">
        <div className="row gy-4">


            {author.map((item , i)=>{

        return    <div id="i" className="col-12 col-md-6 col-lg-4">
                <div className="team-card">
                    <div className="position-relative d-inline-block mb-3">
                        <img
                        src={item.avatar}
                        alt={item.name}
                        />
            <div className="status-dot">
                <svg width="12" height="12" fill="currentColor" viewBox="0 0 20 20" className="text-white" >
                <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
                />
            </svg>
            </div>
        </div>

        <div><h5>{item.name}</h5></div>
        <div><p>{item.role}</p></div>

        <div className="d-flex justify-content-center gap-2 social-icons">
        <a href="#" className="social-orange">
            <svg
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 24 24"
            >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        </a>
        <a href="#">
            <svg
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 24 24"
            >
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
        </a>
        <a href="#" className="social-blue">
            <svg
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 24 24"
            >
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        </a>
        </div>
    </div>
            </div>


            })}




        </div>
    </div>

    </section>

    {/* section-4 */}
    <section className="text-center gradient-bg py-5 text-white">
        <div className="w-50 m-auto">
            <h2 className="mb-3">لديك أسئلة؟ دعنا نتحدث!</h2>
            <p>نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.</p>
        </div>
        <div>
            <button className="bg-button-orang rounded-3 py-3 px-4 ms-3">تصفح المقالات</button>
            <button className="bg-button-white rounded-3 py-3 px-4 ">تواصل معنا</button>
        </div>

    </section>

    


    </>
  );
}



