import React from 'react'

import './Error.css'

export default function Error() {

  return (
    <section className="grid-section d-flex flex-column justify-content-center text-center justify-content-around">

        <div className=''>
        <span className='text-orange  display-1 fw-bold'>404</span>
        </div>
        
        <div className="text-center">
            <span className="fa-stack fa-4x">
                <i className="fa-solid fa-circle fa-stack-2x "style={{color:'#492907'}} ></i>
                <i className="fa-regular fa-face-frown fa-stack-1x fa-inverse " style={{color:'#FF6900'}}></i>
            </span>
        </div>

        <div className='text-white'>
            <h2 className='mb-2'>عفواً! الصفحة غير موجودة</h2>
            <p>الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.</p>
        </div>

        <div>
            <div className='d-flex justify-content-center py-3 mb-5'>
                <div className='ms-3 bg-orang rounded-5 py-3 px-5  hoverS'><a href="/"><i className='fa-solid fa-home me-3 '></i> الذهاب الي الرئيسية</a></div>
                <div className=' rounded-5 py-2 px-4 d-flex justify-contect-center align-items-center activebtn'><a href="/blog"><i className='fas fa-book ms-2'></i>تصفح المقالات </a></div>
            </div>
        </div>

        <div className="pt-4 border-top border-secondary text-center">

    <p className="text-secondary small mb-3">قد تجد هذه مفيدة:</p>
    <div className="d-flex flex-wrap justify-content-center gap-3 small">
    <a 
        href="/blog" 
        className="text-warning text-decoration-none fw-medium"
    >
            المدونة
    </a>
    <span className="text-secondary">•</span>

    <a 
        href="/about" 
        className="text-warning text-decoration-none fw-medium"
    >
        من نحن
    </a>
    <span className="text-secondary">•</span>

    <a 
        href="" 
        className="text-warning text-decoration-none fw-medium"
    >
        الخصوصية
    </a>

</div>
        </div>

    </section>
);
}




