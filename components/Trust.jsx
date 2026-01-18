import { Button } from "@/components/ui/button";

const Trust = () => {
  return (
    <div className="bg-white py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Quote Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-normal text-gray-900 mb-4 max-w-3xl mx-auto leading-tight">
            "Knowledge is power — and it starts with what you put in your hair."
          </h2>
          <p className="text-gray-500 text-sm">— HairSafe Team</p>
        </div>

        {/* Trust Features */}
        <div className="flex flex-wrap justify-center items-start gap-12 md:gap-16 mb-20">
          {/* Feature 1 */}
          <div className="flex flex-col items-center gap-4 max-w-[200px]">
            <div className="w-20 h-20 rounded-full bg-[#F5E6D3] flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="57" height="57" viewBox="0 0 77 77" fill="none">
                <g clip-path="url(#clip0_18635_10111)">

                </g>
                <defs>
                  <clipPath id="clip0_18635_10111">
                    <rect width="76.8372" height="76.8372" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </div>
            <span className="text-gray-900 text-base font-medium text-center">
              Science-backed data
            </span>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-center gap-4 max-w-[200px]">
            <div className="w-20 h-20 rounded-full bg-[#F5E6D3] flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="57" height="57" viewBox="0 0 75 75" fill="none">

                <path d="M36.3159 45.0458L28.7105 38.2595C28.2279 37.8353 28.184 37.104 28.6228 36.6214C29.0469 36.1387 29.7782 36.0948 30.2608 36.5336L36.6815 42.2669L47.8702 30.6541C48.309 30.1861 49.0549 30.1861 49.5083 30.6248C49.9763 31.0782 49.9763 31.8095 49.5375 32.2629L37.2373 45.0165C37.0033 45.2798 36.5938 45.2944 36.3159 45.0458Z" fill="#CC5500" />
              </svg>
            </div>
            <span className="text-gray-900 text-base font-medium text-center">
              No brand bias
            </span>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-center gap-4 max-w-[200px]">
            <div className="w-20 h-20 rounded-full bg-[#F5E6D3] flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="57" height="57" viewBox="0 0 77 77" fill="none">

                <path d="M54.7114 66.536H22.1222C19.9572 66.536 18.1963 64.7315 18.1963 62.513V56.8116C18.1963 45.4169 27.2662 36.1469 38.4168 36.1469C49.5673 36.1469 58.6373 45.4169 58.6373 56.8116V62.513C58.6373 64.7314 56.8763 66.536 54.7114 66.536ZM38.4168 38.6261C28.5911 38.6261 20.5975 46.7845 20.5975 56.812V62.5136C20.5975 63.3651 21.2815 64.058 22.1222 64.058H54.7108C55.5515 64.058 56.2355 63.3651 56.2355 62.5136V56.812C56.2361 46.7845 48.2425 38.6261 38.4168 38.6261ZM37.9994 34.6987C31.8816 34.6987 26.9034 29.609 26.9034 23.3519C26.9034 17.0956 31.8811 12.0063 37.9996 12.0063C44.1185 12.0063 49.0961 17.096 49.0961 23.3525C49.0961 29.6095 44.1179 34.6987 37.9996 34.6987H37.9994ZM37.9994 14.485C33.2052 14.485 29.3045 18.4632 29.3045 23.3525C29.3045 28.2427 33.2052 32.2207 37.9994 32.2207C42.7941 32.2207 46.6948 28.2425 46.6948 23.3525C46.6948 18.4632 42.7941 14.485 37.9996 14.485H37.9994Z" fill="#CC5500" />
              </svg>
            </div>
            <span className="text-gray-900 text-base font-medium text-center">
              Built for real people
            </span>
          </div>
        </div>

        {/* CTA Section */}
        {/* <div className="text-center">
          <h3 className="text-[81px] md:text-4xl font-normal text-[#1D1D1F] mb-3 max-w-md mx-auto leading-tight">
            Take the guesswork out of hair care.
          </h3>
          <p className="text-gray-600 text-base mb-8">
            Scan smarter. Choose better. Protect your crown.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-4">
            <Button className="bg-[#5C4033] text-white px-8 py-3 rounded-full hover:bg-[#4a3328] transition-colors text-base">
              Scan a Product
            </Button>
            <Button
              variant="outline"
              className="border-2 border-gray-300 text-gray-900 px-8 py-3 rounded-full hover:bg-gray-50 transition-colors text-base bg-white"
            >
              Learn How to work
            </Button>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Trust;
