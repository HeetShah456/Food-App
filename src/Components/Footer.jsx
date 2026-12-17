import React from 'react'

const Footer = () => {
  return (
    <div>
      <footer className="footer sm:footer-horizontal xl:px-24 py-10 px-4 bg-secondary text-red text-lg font-bold p-10">
  <aside>
    <img src="/logo.png" alt="" width={100} height={100} />
    <p className='my-5 md:w-40'>
      Food-App
      <br />
      Providing reliable tech and food since 1992
    </p>
  </aside>
  <nav>
    <h6 className="footer-title font-bold">Services</h6>
    <a className="link link-hover font-bold">Branding</a>
    <a className="link link-hover font-bold">Design</a>
    <a className="link link-hover font-bold">Marketing</a>
    <a className="link link-hover font-bold">Advertisement</a>
  </nav>
  <nav>
    <h6 className="footer-title">Company</h6>
    <a className="link link-hover">About us</a>
    <a className="link link-hover">Contact</a>
    <a className="link link-hover">Jobs</a>
    <a className="link link-hover">Press kit</a>
  </nav>
  <nav>
    <h6 className="footer-title">Legal</h6>
    <a className="link link-hover">Terms of use</a>
    <a className="link link-hover">Privacy policy</a>
    <a className="link link-hover">Cookie policy</a>
  </nav>
</footer>
    </div>
  )
}

export default Footer
