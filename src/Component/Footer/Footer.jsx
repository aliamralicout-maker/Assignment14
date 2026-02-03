import React from 'react'
import style from './Footer.module.css'
import {siteInfo} from '../../../posts.json'

export default function Footar() {

const item = siteInfo.social;


return (
    <>
        <section className = {`py-5 text-white ${style.bgFooter} ${style.borderBottom} ${style.borderTop}`}>
            <div className="container">

<div className="row">

                <div className="col-12 col-md-6 col-lg-3">
            <div className='d-flex align-content-center'>
                <div className={`py-3 px-4 rounded-4 ms-4 ${style.bgOrange}`}><a href=""></a>ع</div>
                <div className='align-self-center fw-bold fs-2'><span>عدسة</span></div>
            </div>
            <div className={`${style.colorGrayLight} py-3`}><p>مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.</p></div>

            <div className='d-flex w-25'>
                <div className={`fs-2 ms-3 p-1 rounded-4 ${style.bgGrayInput}`}><a href= {item.youtube} ><i className={`fab fa-youtube ${style.colorGraylight}`}></i></a></div>
                <div className={`fs-2 ms-3 p-1 rounded-4 ${style.bgGrayInput}`}><a href= {item.twitter} ><i className={`fa-brands fa-x-twitter ${style.colorGraylight}`}></i></a></div>
                <div className={`fs-2 ms-3 p-1 rounded-4 ${style.bgGrayInput}`}><a href= {item.github} ><i className={`fa-brands fa-github ${style.colorGraylight}`}></i></a></div>
                <div className={`fs-2 ms-3 p-1 rounded-4 ${style.bgGrayInput}`}><a href= {item.linkedin} ><i className={`fab fa-linkedin ${style.colorGraylight}`}></i></a></div>
            </div>
                </div>

                <div className="col-12 col-md-6 col-lg-3">
                <div ><h3 className={`fs-6 py-4 ${style.lineAfter}`}>استكشف</h3></div>
                <ul className={`w-25 ${style.colorGrayLight} ${style.fsS}  ${style.noBullets} `}>
                    <li className={` d-flex ${style.hoverI}`}><i className='fas fa-angle-left mt-1'></i> الرئيسية</li>
                    <li className={`py-3 d-flex ${style.hoverI}`}><i className='fas fa-angle-left mt-1'></i> المدونه</li>
                    <li className={` d-flex ${style.noWrap} ${style.hoverI}`}><i className='fas fa-angle-left mt-1'></i> من نحن</li>
                </ul>
                </div>

                <div className="col-12 col-md-6 col-lg-3">
                <div ><h3 className={`fs-6 py-4 ${style.lineAfter}`}>التصنيفات</h3></div>
                <ul className={`${style.colorGrayLight} ${style.fsS} ${style.noBullets}`}>
                    <li className={` d-flex ${style.hoverI}`}><i className='fas fa-angle-left mt-1 '></i> اضاءة</li>
                    <li className={`py-3 d-flex ${style.hoverI}`}><i className='fas fa-angle-left mt-1'></i> بورتريه</li>
                    <li className={`pb-3 d-flex ${style.hoverI}`}><i className='fas fa-angle-left mt-1'></i> مناظر طبيعية</li>
                    <li className={` d-flex ${style.hoverI}`}><i className='fas fa-angle-left mt-1'></i>تقنيات </li>
                </ul>
                </div>
                
                <div className="col-12 col-md-6 col-lg-3">
                <div ><h3 className={`fs-6 py-4 ${style.lineAfter}`}>ابقي علي اطلاع</h3></div>
                <div className={`${style.colorGrayLight} py-2`}><p>اشترك للحصول على أحدث المقالات والتحديثات.</p></div>

                <div>
                    <input className={`${style.bgInput} rounded-3 w-100 py-2`} type="text" placeholder='ادخل البريد الالكتروني...' />
                    <button className='btn  btn-danger rounded-4 w-100 py-2 my-3'>اشترك</button>
                </div>
                </div>
</div>
</div>
        </section>

        <section className={`${style.bgFooter} text-white py-3`}> 
            <div className='d-flex justify-content-between px-3'>
                <div className={`ms-3 ${style.fsS} ${style.colorGraylight}`}><p>© 2026 عدسة. صنع بكل  <i className={`${style.textOrange} fas fa-heart`}></i>  جميع الحقوق محفوظة.</p></div>
                <div className=''>
                    <a className={`ms-3 ${style.fsS2}`} href="">سياسة الخصوصية</a>
                    <a className={` ${style.fsS2}`} href="">شروط الخدمة</a>
                </div>
            </div>
        </section>
</>
)   
}

