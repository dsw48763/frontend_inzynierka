import React, {useEffect} from 'react';

import {Container, Row, Col, Form, FormGroup} from 'reactstrap'

import {useParams} from 'react-router-dom'
import blogData from '../Assets/data/blogData.js';
import Helmet from '../Components/Helmet.js'
import {Link} from 'react-router-dom'

import '../styles/blog-details.css'
import commentImg from '../Assets/ava-3.jpg'


const BlogDetails = () => {

    const {slug} = useParams();

    const blog = blogData.find((blog) => blog.title ===slug);

    useEffect(()=>{
        window.scrollTo(0, 0)
    }, [blog]);

    return <Helmet title={blog.title}>
        <section>
            <Container>
            <Row>
                <Col lg='8' md='8'>
                    <div className="blog__details">
                        <img src={blog.imgUrl} className='w-100'/>
                        <h2 className="section__title mt-4">{blog.title}</h2>

                        <div className="blog__publisher d-flex align-items-center gap-4 mb-4">
                            <span className="blog__author">
                                <i class='ri-user-line'></i> {blog.author}
                            </span> 

                            <span className="d-flex align-items-center gap-1 section__description">
                            <i class="ri-calendar-line"></i> {blog.date}
                        </span>

                        <span className="d-flex align-items-center gap-1 section__description">
                            <i class="ri-time-line"></i> {blog.time}
                        </span>
                        </div>

                        <p className="section__description">{blog.description}</p>

                        <h6 className="ps-5 fw-normal">
                            <blockquote className='fs-4'>{blog.quote}</blockquote>
                        </h6>


                        <p className="section__description">{blog.description}</p>
                    </div>


                    <div className="comment__list mt-5">
                        <h4 className="mb-5">3 comments</h4>

                       <div className="single__comment d-flex gap-3">
                        <img src={commentImg} alt="user_img"/>
                        <div className="comment__content">
                            <h6 className='fw-bold'>Ziutek ziutkowski</h6>
                            <p className="section__description mb-0">8 grudnia, 2025</p>
                            <p className="section__description">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam a nulla laborum assumenda in aspernatur quis, blanditiis facilis magnam labore?</p>


                            <span className="replay d-flex align-items-center gap-1 mb-5">
                                <i class="ri-reply-line"></i> Odpowiedz
                            </span>
                        </div>
                       </div>

                        

                    </div>
                </Col>

                <Col lg='4' md='4'>
                <div className="recent__post mb-4">
                    <h5 className='fw-bold'>Polecane posty</h5>
                </div>
                    {
                        blogData.map(item=>(
                            <div className="recent__blog-post mb-4">
                                <div className="recent__blog-item d-flex gap-3">
                                    <img src={item.imgUrl} className='w-25 rounded-2'/>
                                    <h6><Link to={`/blogs/${item.title}`}>{blog.title}</Link></h6>
                                </div>
                            </div>
                        ))
                    }


                </Col>
            </Row>
        </Container>
        </section>
     </Helmet>
};

export default BlogDetails;