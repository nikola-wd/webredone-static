import Link from 'next/link';
import { LogoWhite } from '../SVG/LogoWhite';
export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="
        relative z-[1] overflow-hidden pt-[90px] pb-[40px]
        bg-ink-gradient
        before:pointer-events-none before:absolute before:inset-0 before:bg-grid-light before:bg-[length:54px_54px] before:opacity-40 before:[mask-image:radial-gradient(circle_at_50%_0%,#000,transparent_72%)]
        after:pointer-events-none after:absolute after:left-1/2 after:top-0 after:h-px after:w-[60%] after:-translate-x-1/2 after:bg-gradient-to-r after:from-transparent after:via-secondary/50 after:to-transparent
      "
    >
      <div className="absolute w-[1150px] right-[-20px] top-0 opacity-[0.08]">
        <svg viewBox="0 0 145.3 86" className="w-full h-auto">
          <title>WebRedone white logo</title>
          <polygon
            fill="#fff"
            points="86,43 79.1,43 79.1,7 66.3,7 66.3,43 59.3,43 59.3,0 86,0"
          />
          <path
            fill="#fff"
            d="M43,86c23.7,0,43-19.3,43-43h-7c0,19.9-16.2,36-36,36c-19.9,0-36-16.2-36-36V7h12.8v36
              c0,12.8,10.4,23.3,23.3,23.3c12.8,0,23.3-10.4,23.3-23.3h-7c0,9-7.3,16.3-16.3,16.3c-9,0-16.3-7.3-16.3-16.3V0H0v43
              C0,66.7,19.3,86,43,86z"
          />
          <path
            fill="#bbbdbf"
            d="M86,3.2v14.3c-2.6,1.7-5,3.8-7,6.1V7h-0.2C81.1,5.5,83.5,4.2,86,3.2z"
          />
          <path
            fill="#a6a8ac"
            d="M63.6,72.6c1.4,1.9,3,3.6,4.6,5.3c1.6-1.1,3.1-2.4,4.5-3.7c1.7-1.6,3.2-3.4,4.6-5.2
              c-1.7-1.7-3.3-3.5-4.7-5.5c-1.4,2-2.9,3.8-4.6,5.5C66.6,70.3,65.1,71.5,63.6,72.6z"
          />
          <path
            fill="#fff"
            d="M102.3,86c-23.7,0-43-19.3-43-43h7c0,19.9,16.2,36,36,36c19.9,0,36-16.2,36-36V7h-12.8v36
              c0,12.8-10.4,23.3-23.3,23.3c-12.8,0-23.3-10.4-23.3-23.3h7c0,9,7.3,16.3,16.3,16.3c9,0,16.3-7.3,16.3-16.3V0h26.7v43
              C145.3,66.7,126,86,102.3,86z"
          />
          <path
            fill="#fff"
            d="M105.8,0v26.7h-3.5C93.3,26.7,86,34,86,43h-7c0-11.6,8.6-21.3,19.8-23V7.1
              C94.3,7.6,90,8.9,86,10.9c-2.5,1.3-4.8,2.8-7,4.6C71.2,22.1,66.3,32,66.3,43h-7c0-15.1,7.8-28.4,19.6-36c2.2-1.5,4.6-2.7,7.2-3.8
              c5-2.1,10.5-3.2,16.3-3.2H105.8z"
          />
        </svg>
      </div>

      <div className="px-[15px] w-full mx-auto md:w-[960px] lg:w-[1199px] xl:w-[1470px] relative max-w-[calc(100%-30px)]">
        <div className="flex flex-wrap gap-[30px] lg:flex-nowrap">
          <div className="flex-1 max-w-[500px] max-[810px]:mb-[60px] max-[810px]:min-h-[290px]">
            <Link
              href="/"
              className="block translate-y-[-14px] mb-[14px] transition-opacity duration-200 hover:opacity-80"
              aria-label="Web Redone Logo Footer - Go to homepage"
            >
              <LogoWhite width={240} />
            </Link>
            <p className="text-[#fefefe] leading-[1.7]">
              WebREDONE is a team of skilled full-stack developers, each having
              years of experience and eager to help you bring your idea to life.
            </p>
            <p className="text-[17px] mt-[70px] mb-0 text-[#fefefe] block max-[810px]:hidden">
              &copy; {currentYear} All Rights Reserved | WebREDONE.com
            </p>
          </div>
          {/* Placeholder navigation */}
          <nav
            aria-label="footer navigation"
            className="flex flex-col items-center pr-[50px] max-[810px]:min-h-[290px] max-[810px]:mb-[60px] max-[810px]:align-start max-[810px]:pl-[60px] max-[540px]:p-0 max-[490px]:p-0"
          >
            <h5 className="mb-[26px] text-white font-semibold">Site Links</h5>
            <ul className="m-0 flex list-none flex-col space-y-[14px] p-0 max-[810px]:space-y-[8px]">
              {[
                { href: '/about-us/', label: 'About' },
                { href: '/services/', label: 'Services' },
                { href: '/portfolio/', label: 'Portfolio' },
                { href: '/contact-us/', label: 'Contact' },
              ].map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-[19px] tracking-[0.4px] text-white/80 no-underline transition-colors duration-200 hover:text-white"
                  >
                    <span className="h-px w-0 bg-accent transition-all duration-300 ease-spring group-hover:w-5" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="w-[350px] max-[1070px]:w-[260px] max-[810px]:w-[340px] max-[810px]:max-w-[340px] max-[810px]:min-h-[290px] max-[810px]:mb-[60px] max-[810px]:pl-0 max-[490px]:w-full max-[490px]:max-w-full max-[490px]:min-w-full">
            <h5 className="text-white font-normal mb-[30px]">Get in Touch</h5>
            <p className="text-[#fefefe] mb-4">
              We&apos;d love to hear about your idea. Let&apos;s bring it to life
              together.
            </p>

            <p className="mb-[26px]">
              <a
                href="mailto:nikola@webredone.com"
                aria-label="Email Webredone"
                className="inline-flex items-center text-white no-underline"
              >
                <svg className="w-[22px] mr-[10px]" viewBox="0 0 395 395">
                  <polygon
                    points="395,320.089 395,74.911 258.806,197.5"
                    fill="#fff"
                  />
                  <polygon
                    points="197.5,252.682 158.616,217.682 22.421,340.271 372.579,340.271 236.384,217.682"
                    fill="#fff"
                  />
                  <polygon
                    points="372.579,54.729 22.421,54.729 197.5,212.318"
                    fill="#fff"
                  />
                  <polygon
                    points="0,74.911 0,320.089 136.194,197.5"
                    fill="#fff"
                  />
                </svg>
                nikola@webredone.com
              </a>
            </p>
            <div className="flex items-center space-x-[15px]">
              <a
                href="https://www.facebook.com/webredone/"
                rel="noopener noreferrer"
                target="_blank"
                aria-label="Webredone Facebook Profile"
                className="flex justify-center items-center w-[50px] h-[50px] rounded-full bg-white transition-all duration-200 ease-in-out hover:scale-[1.05] text-brand fill-current"
              >
                <svg viewBox="0 0 96.124 96.123" className="w-[20px] h-[20px]">
                  <path
                    d="M72.089,0.02L59.624,0C45.62,0,36.57,9.285,36.57,23.656v10.907H24.037c-1.083,0-1.96,0.878-1.96,1.961v15.803   c0,1.083,0.878,1.96,1.96,1.96h12.533v39.876c0,1.083,0.877,1.96,1.96,1.96h16.352c1.083,0,1.96-0.878,1.96-1.96V54.287h14.654   c1.083,0,1.96-0.877,1.96-1.96l0.006-15.803c0-0.52-0.207-1.018-0.574-1.386c-0.367-0.368-0.867-0.575-1.387-0.575H56.842v-9.246   c0-4.444,1.059-6.7,6.848-6.7l8.397-0.003c1.082,0,1.959-0.878,1.959-1.96V1.98C74.046,0.899,73.17,0.022,72.089,0.02z"
                    fill="currentColor"
                  />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/webredone/"
                rel="noopener noreferrer"
                target="_blank"
                aria-label="Webredone Instagram Profile"
                className="flex justify-center items-center w-[50px] h-[50px] rounded-full bg-white transition-all duration-200 ease-in-out hover:scale-[1.05] text-brand fill-current"
              >
                <svg
                  viewBox="0 0 438.536 438.536"
                  className="w-[20px] h-[20px]"
                >
                  <path
                    d="M421.981,16.562C410.941,5.519,397.711,0,382.298,0H56.248C40.83,0,27.604,5.521,16.561,16.562   C5.52,27.6,0.001,40.828,0.001,56.243V382.29c0,15.413,5.518,28.644,16.56,39.683c11.043,11.04,24.272,16.563,39.687,16.563   h326.046c15.41,0,28.644-5.523,39.684-16.563c11.043-11.039,16.557-24.27,16.557-39.683V56.243   C438.534,40.825,433.021,27.604,421.981,16.562z M157.462,158.025c17.224-16.652,37.924-24.982,62.097-24.982   c24.36,0,45.153,8.33,62.381,24.982c17.228,16.655,25.837,36.785,25.837,60.386c0,23.598-8.609,43.729-25.837,60.379   c-17.228,16.659-38.014,24.988-62.381,24.988c-24.172,0-44.87-8.336-62.097-24.988c-17.228-16.652-25.841-36.781-25.841-60.379   C131.621,194.81,140.234,174.681,157.462,158.025z M388.865,370.589c0,4.945-1.718,9.083-5.141,12.416   c-3.433,3.33-7.519,4.996-12.282,4.996h-305.2c-4.948,0-9.091-1.666-12.419-4.996c-3.333-3.326-4.998-7.471-4.998-12.416V185.575   H89.08c-3.805,11.993-5.708,24.462-5.708,37.402c0,36.553,13.322,67.715,39.969,93.511c26.65,25.786,58.721,38.685,96.217,38.685   c24.744,0,47.583-5.903,68.527-17.703c20.937-11.807,37.486-27.839,49.676-48.112c12.183-20.272,18.274-42.4,18.274-66.38   c0-12.94-1.91-25.406-5.715-37.402h38.547v185.014H388.865z M388.865,115.626c0,5.52-1.903,10.184-5.716,13.99   c-3.805,3.809-8.466,5.711-13.989,5.711h-49.676c-5.517,0-10.185-1.903-13.99-5.711c-3.806-3.806-5.708-8.47-5.708-13.99V68.522   c0-5.33,1.902-9.945,5.708-13.848c3.806-3.901,8.474-5.854,13.99-5.854h49.676c5.523,0,10.185,1.952,13.989,5.854   c3.812,3.903,5.716,8.518,5.716,13.848V115.626z"
                    fill="currentColor"
                  />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/webredone"
                rel="noopener noreferrer"
                target="_blank"
                aria-label="Webredone Linkedin Profile"
                className="flex justify-center items-center w-[50px] h-[50px] rounded-full bg-white transition-all duration-200 ease-in-out hover:scale-[1.05] text-brand fill-current"
              >
                <svg viewBox="0 0 512 512" className="w-[20px] h-[20px]">
                  <rect y="160" width="114.496" height="352" fill="currentColor" />
                  <path
                    d="M426.368,164.128c-1.216-0.384-2.368-0.8-3.648-1.152c-1.536-0.352-3.072-0.64-4.64-0.896    c-6.08-1.216-12.736-2.08-20.544-2.08c-66.752,0-109.088,48.544-123.04,67.296V160H160v352h114.496V320    c0,0,86.528-120.512,123.04-32c0,79.008,0,224,0,224H512V274.464C512,221.28,475.552,176.96,426.368,164.128z"
                    fill="currentColor"
                  />
                  <circle cx="56" cy="56" r="56" fill="currentColor" />
                </svg>
              </a>
              <a
                href="https://twitter.com/webredone"
                rel="noopener noreferrer"
                target="_blank"
                aria-label="Webredone Twitter Profile"
                className="flex justify-center items-center w-[50px] h-[50px] rounded-full bg-white transition-all duration-200 ease-in-out hover:scale-[1.05] text-brand fill-current"
              >
                <svg viewBox="0 0 512 512" className="w-[20px] h-[20px]">
                  <path
                    d="M512,97.248c-19.04,8.352-39.328,13.888-60.48,16.576c21.76-12.992,38.368-33.408,46.176-58.016
									c-20.288,12.096-42.688,20.64-66.56,25.408C411.872,60.704,384.416,48,354.464,48c-58.112,0-104.896,47.168-104.896,104.992
									c0,8.32,0.704,16.32,2.432,23.936c-87.264-4.256-164.48-46.08-216.352-109.792c-9.056,15.712-14.368,33.696-14.368,53.056
									c0,36.352,18.72,68.576,46.624,87.232c-16.864-0.32-33.408-5.216-47.424-12.928c0,0.32,0,0.736,0,1.152
									c0,51.008,36.384,93.376,84.096,103.136c-8.544,2.336-17.856,3.456-27.52,3.456c-6.72,0-13.504-0.384-19.872-1.792
									c13.6,41.568,52.192,72.128,98.08,73.12c-35.712,27.936-81.056,44.768-130.144,44.768c-8.608,0-16.864-0.384-25.12-1.44
									C46.496,446.88,101.6,464,161.024,464c193.152,0,298.752-160,298.752-298.688c0-4.64-0.16-9.12-0.384-13.568
									C480.224,136.96,497.728,118.496,512,97.248z"
                  />
                </svg>
              </a>
            </div>

            <address className="not-italic mt-[20px]">
              <h6 className="text-white text-[17px] tracking-[1px] mb-[4px]">
                Web Redone
              </h6>
              <p className="text-[14px] leading-[1.55] text-[#fefefe]">
                <span>
                  <span>Sarajevska 20</span>
                  <br />
                  <span>
                    <span>Belgrade</span>, <span>Serbia</span>{' '}
                    <span>11000</span>
                  </span>
                </span>
              </p>
            </address>

            <div className="mt-6">
              <ul className="m-0 flex list-none items-center gap-3 p-0">
                <li>
                  <Link
                    href="/privacy-policy/"
                    className="text-[13px] tracking-[0.03em] text-white/60 underline decoration-white/25 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-accent"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li aria-hidden className="h-3 w-px bg-white/20" />
                <li>
                  <Link
                    href="/terms-of-use/"
                    className="text-[13px] tracking-[0.03em] text-white/60 underline decoration-white/25 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-accent"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <p className="text-[17px] mt-[70px] mb-0 text-[#fefefe] hidden max-[810px]:block">
          &copy; {currentYear} webredone.com | All Rights Reserved
        </p>
      </div>
    </footer>
  );
};
