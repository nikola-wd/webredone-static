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
            <a
              href="/"
              className="block translate-y-[-14px] mb-[14px] transition-opacity duration-200 hover:opacity-80"
              aria-label="Web Redone Logo Footer - Go to homepage"
            >
              <svg width="240" viewBox="0 0 336.2 86">
                <polygon
                  fill="#fff"
                  points="86,43 79.1,43 79.1,7 66.3,7 66.3,43 59.3,43 59.3,0 86,0"
                />
                <path
                  fill="#fff"
                  d="M43,86c23.7,0,43-19.3,43-43h-7c0,19.9-16.2,36-36,36c-19.9,0-36-16.2-36-36V7
							h12.8v36c0,12.8,10.4,23.3,23.3,23.3c12.8,0,23.3-10.4,23.3-23.3h-7c0,9-7.3,16.3-16.3,16.3c-9,0-16.3-7.3-16.3-16.3V0H0v43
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
                  d="M102.3,86c-23.7,0-43-19.3-43-43h7c0,19.9,16.2,36,36,36c19.9,0,36-16.2,36-36V7
							h-12.8v36c0,12.8-10.4,23.3-23.3,23.3c-12.8,0-23.3-10.4-23.3-23.3h7c0,9,7.3,16.3,16.3,16.3c9,0,16.3-7.3,16.3-16.3V0h26.7v43
							C145.3,66.7,126,86,102.3,86z"
                />
                <path
                  fill="#fff"
                  d="M105.8,0v26.7h-3.5C93.3,26.7,86,34,86,43h-7c0-11.6,8.6-21.3,19.8-23V7.1
							C94.3,7.6,90,8.9,86,10.9c-2.5,1.3-4.8,2.8-7,4.6C71.2,22.1,66.3,32,66.3,43h-7c0-15.1,7.8-28.4,19.6-36c2.2-1.5,4.6-2.7,7.2-3.8
							c5-2.1,10.5-3.2,16.3-3.2H105.8z"
                />
                <path
                  fill="#fff"
                  d="M183.5,13.4h4.7v17.5c0,2.9-1.4,4.4-4.1,4.4h-2.5c-1.6,0-2.8-0.5-3.5-1.6
							c-0.6,1.1-1.8,1.6-3.5,1.6h-2.5c-2.8,0-4.1-1.5-4.1-4.4V13.4h4.7v17.9c0,0.2,0.1,0.3,0.2,0.5c0.1,0.1,0.3,0.2,0.5,0.2h1.8
							c0.2,0,0.3-0.1,0.5-0.2c0.1-0.1,0.2-0.3,0.2-0.5V13.4h4.7v17.9c0,0.2,0.1,0.3,0.2,0.5c0.1,0.1,0.3,0.2,0.5,0.2h1.8
							c0.2,0,0.3-0.1,0.4-0.2c0.1-0.1,0.2-0.3,0.2-0.5V13.4z"
                />
                <path
                  fill="#fff"
                  d="M201.6,31.1h5.2V35h-9.8V13.4h9.8v3.8h-5.2v5.1h4.8V26h-4.8V31.1z"
                />
                <path
                  fill="#fff"
                  d="M226.1,23.2c1.4,0.5,2.2,1.7,2.2,3.5v3.9c0,2.9-1.4,4.4-4.1,4.4h-8.6V13.4h8.3
							c2.8,0,4.1,1.5,4.1,4.4v2C228,21.6,227.4,22.7,226.1,23.2z M222.7,16.6h-2.5v5.8h2.5c0.2,0,0.3-0.1,0.4-0.2
							c0.1-0.1,0.2-0.3,0.2-0.5v-4.4c0-0.2-0.1-0.3-0.2-0.5C223,16.7,222.9,16.6,222.7,16.6z M223.6,31.1v-4.8c0-0.2-0.1-0.3-0.2-0.5
							c-0.1-0.1-0.3-0.2-0.5-0.2h-2.7v6.2h2.7c0.2,0,0.3-0.1,0.5-0.2C223.5,31.5,223.6,31.3,223.6,31.1z"
                />
                <rect
                  x="234.9"
                  y="22.7"
                  fill="#fff"
                  width="99.6"
                  height="3.4"
                />
                <path
                  fill="#fff"
                  d="M179.9,62.1h-0.6h-5.4v7.4H168v-26h11.3c6.8,0,10.7,3.3,10.7,9
							c0,4-1.7,6.9-4.9,8.4l5.5,8.6H184L179.9,62.1z M179.3,57.2c3.2,0,5.1-1.5,5.1-4.5c0-2.9-1.9-4.4-5.1-4.4h-5.4v8.8H179.3z"
                />
                <path
                  fill="#fff"
                  d="M202.7,48.4v5.7h12.6v4.9h-12.6v5.8H217v4.9h-20.2v-26h19.8v4.9H202.7z"
                />
                <path
                  fill="#fff"
                  d="M234.6,43.5c8.1,0,13.7,5.3,13.7,13c0,7.7-5.7,13-13.9,13h-10.8v-26H234.6z
							M229.4,64.6h5.3c4.3,0,7.5-3.3,7.5-8c0-4.8-3.3-8.1-7.8-8.1h-5.1V64.6z"
                />
                <path
                  fill="#fff"
                  d="M279.4,56.6c0,7.5-6,13.3-14,13.3c-8,0-14-5.7-14-13.3c0-7.6,6-13.2,14-13.2
							C273.4,43.4,279.4,49,279.4,56.6z M257.5,56.6c0,4.6,3.7,8.1,8,8.1s7.9-3.6,7.9-8.1c0-4.6-3.5-8.1-7.9-8.1
							C261.1,48.5,257.5,52,257.5,56.6z"
                />
                <path
                  fill="#fff"
                  d="M303.4,69.6l-12.6-16.7v16.7h-5.6v-26h5.4l12.6,16.7V43.5h5.6v26H303.4z"
                />
                <path
                  fill="#fff"
                  d="M322.2,48.4v5.7h12.6v4.9h-12.6v5.8h14.4v4.9h-20.2v-26h19.8v4.9H322.2z"
                />
              </svg>
            </a>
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
                { href: '/about-us', label: 'About' },
                { href: '/services', label: 'Services' },
                { href: '/portfolio', label: 'Portfolio' },
                { href: '/contact-us', label: 'Contact' },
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
              We'd love to hear about your idea. Let's bring it to life
              together.
            </p>

            <p className="mb-[6px]">
              <a
                href="mailto:contact@webredone.com"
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
                contact@webredone.com
              </a>
            </p>
            <p className="mb-[26px]">
              <a
                href="skype:live:web_redone?chat"
                aria-label="Skype Webredone"
                className="inline-flex items-center text-white no-underline"
              >
                <svg
                  className="w-[22px] mr-[10px]"
                  viewBox="0 0 430.123 430.123"
                >
                  <path
                    d="M412.164,246.198c1.605-10.155,2.45-20.544,2.45-31.148c0-110.215-89.342-199.555-199.56-199.555   c-10.576,0-20.995,0.871-31.141,2.458C165.534,6.581,143.842,0,120.595,0C53.996,0,0.005,53.984,0.005,120.59   c0,23.242,6.585,44.916,17.952,63.332c-1.573,10.172-2.439,20.528-2.439,31.132c0,110.223,89.34,199.536,199.532,199.536   c10.585,0,21.007-0.816,31.152-2.417c18.398,11.35,40.072,17.949,63.314,17.949c66.617,0,120.602-53.998,120.602-120.602   C430.123,286.269,423.542,264.6,412.164,246.198z M309.801,305.81c-8.442,12.153-20.843,21.65-37.047,28.479   c-16.237,6.847-35.428,10.254-57.59,10.254c-26.562,0-48.554-4.648-65.913-14.034c-12.305-6.721-22.313-15.737-30.007-26.98   c-7.71-11.252-11.619-22.271-11.619-33.015c0-6.338,2.417-11.85,7.122-16.344c4.754-4.527,10.877-6.796,18.104-6.796   c5.92,0,11.005,1.783,15.145,5.316c4.109,3.532,7.556,8.667,10.375,15.443c3.379,7.85,7.049,14.412,10.954,19.648   c3.881,5.171,9.343,9.488,16.417,12.867c6.996,3.388,16.307,5.082,27.958,5.082c15.945,0,28.831-3.449,38.693-10.253   c9.912-6.866,14.673-15.22,14.673-25.314c0-8.051-2.567-14.445-7.831-19.43c-5.312-5.05-12.172-8.896-20.685-11.579   c-8.546-2.711-20.02-5.586-34.399-8.615c-19.308-4.214-35.456-9.119-48.533-14.752c-13.094-5.654-23.522-13.383-31.251-23.146   c-7.745-9.859-11.607-22.113-11.607-36.627c0-13.84,4.077-26.217,12.239-36.989c8.158-10.802,19.961-19.07,35.351-24.829   c15.336-5.757,33.391-8.637,54.075-8.637c16.541,0,30.849,1.914,42.96,5.722c12.078,3.836,22.146,8.898,30.196,15.25   c7.999,6.338,13.885,13.023,17.613,20.038c3.725,7.036,5.601,13.908,5.601,20.614c0,6.235-2.417,11.89-7.127,16.846   c-4.709,4.963-10.733,7.493-17.768,7.47c-6.342,0-11.317-1.463-14.767-4.56c-3.36-2.996-6.889-7.766-10.706-14.414   c-4.825-9.276-10.604-16.503-17.324-21.672c-6.543-5.073-17.338-7.714-32.359-7.682c-13.898,0-25.018,2.84-33.411,8.394   c-8.445,5.643-12.482,12.19-12.501,19.861c0.014,4.807,1.396,8.86,4.177,12.326c2.824,3.498,6.753,6.529,11.803,9.084   c5.052,2.595,10.191,4.602,15.355,6.046c5.225,1.481,13.894,3.622,25.944,6.457c15.112,3.257,28.819,6.896,41.136,10.862   c12.293,3.986,22.784,8.793,31.451,14.52c8.736,5.71,15.564,12.99,20.438,21.783c4.909,8.807,7.354,19.564,7.354,32.222   C322.509,279.968,318.263,293.676,309.801,305.81z"
                    fill="#fff"
                  />
                </svg>
                live:web_redone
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
                    fill="#cc1d5e"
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
                    fill="#cc1d5e"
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
                  <rect y="160" width="114.496" height="352" fill="#cc1d5e" />
                  <path
                    d="M426.368,164.128c-1.216-0.384-2.368-0.8-3.648-1.152c-1.536-0.352-3.072-0.64-4.64-0.896    c-6.08-1.216-12.736-2.08-20.544-2.08c-66.752,0-109.088,48.544-123.04,67.296V160H160v352h114.496V320    c0,0,86.528-120.512,123.04-32c0,79.008,0,224,0,224H512V274.464C512,221.28,475.552,176.96,426.368,164.128z"
                    fill="#cc1d5e"
                  />
                  <circle cx="56" cy="56" r="56" fill="#cc1d5e" />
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
                  <a
                    href="/privacy-policy"
                    className="text-[13px] tracking-[0.03em] text-white/60 underline decoration-white/25 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-accent"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li aria-hidden className="h-3 w-px bg-white/20" />
                <li>
                  <a
                    href="/terms-of-use"
                    className="text-[13px] tracking-[0.03em] text-white/60 underline decoration-white/25 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-accent"
                  >
                    Terms of Service
                  </a>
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
