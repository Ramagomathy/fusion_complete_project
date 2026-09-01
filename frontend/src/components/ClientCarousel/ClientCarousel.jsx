import React from 'react';
import './ClientCarousel.css';
import styled, { keyframes } from 'styled-components';
import a from '../../assets/clients/a.jpg';
import b from '../../assets/clients/b.png';
import c from '../../assets/clients/c.jpg';
import d from '../../assets/clients/d.jpg';
import e from '../../assets/clients/e.jpg';
import f from '../../assets/clients/f.jpg';
import g from '../../assets/clients/g.jpg';
import h from '../../assets/clients/h.png';
import i from '../../assets/clients/i.png';
import j from '../../assets/clients/j.png';
import k from '../../assets/clients/k.png';
import l from '../../assets/clients/l.jpeg';
import m from '../../assets/clients/m.jpeg';
import n from '../../assets/clients/n.jpg';
import o from '../../assets/clients/o.jpg';
import p from '../../assets/clients/p.jpg';
import q from '../../assets/clients/q.jpeg';
import r from '../../assets/clients/r.jpg';
import s from '../../assets/clients/s.png';
import t from '../../assets/clients/t.png';

const scroll = keyframes`
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-100%);
  }
`;

const CarouselWrapper = styled.div`
  padding: 0 100px;  /* Adjust padding as needed */
`;

const CarouselContainer = styled.div`
  overflow: hidden;
  white-space: nowrap;
  display: flex;
  align-items: center;
  color: #259a30;
  margin-bottom: 50px; /* Adjust the margin bottom as needed */
`;

const CarouselTrack = styled.div`
  display: flex;
  animation: ${scroll} 50s linear infinite;
`;

const Logo = styled.div`
  display: inline-block;
  margin: 0 30px;
  flex: 0 0 auto;

  img {
    height: 80px;
    width: auto;
  }
`;

const logos = [a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t];

const ClientCarousel = () => {
  return (
    <CarouselWrapper>
      <h1 className='carousel-title'>Our<br></br><span className='carousel-subtitle'>Clients</span></h1>
      <br />
      <CarouselContainer>
        <CarouselTrack>
          {logos.concat(logos).map((logo, index) => (
            <Logo key={index}>
              <img src={logo} alt={`Client Logo ${index + 1}`} height="60" />
            </Logo>
          ))}
        </CarouselTrack>
      </CarouselContainer>
    </CarouselWrapper>
  );
};

export default ClientCarousel;
