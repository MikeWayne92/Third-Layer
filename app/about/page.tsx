export default function AboutPage() {
  return (
    <div className="bg-[#132A13] py-16 px-6 min-h-[calc(100vh-280px)]">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left */}
          <div>
            <h1 className="text-4xl font-pirulen text-[#ADB5BD] mb-6 tracking-wider">
              ABOUT US
            </h1>
            <p className="text-lg text-[#ADB5BD] opacity-80 mb-6 leading-relaxed">
              Third Layer Co. is dedicated to providing precision-engineered STL
              files for creators who demand quality and reliability.
            </p>
            <p className="text-lg text-[#ADB5BD] opacity-80 mb-6 leading-relaxed">
              We believe that 3D printing should be accessible, intuitive, and
              rewarding. Our designs are tested, optimized, and built with
              attention to the smallest details.
            </p>
            <p className="text-lg text-[#ADB5BD] opacity-80 leading-relaxed">
              Whether you're a hobbyist, maker, or professional, our collection
              offers everything you need to create with confidence.
            </p>
          </div>

          {/* Right */}
          <div className="space-y-8">
            <div className="glass rounded-lg p-6">
              <h3 className="font-pirulen text-[#ADB5BD] text-sm tracking-wider mb-3">
                PRECISION
              </h3>
              <p className="text-[#ADB5BD] opacity-70 text-sm">
                Every file is engineered for optimal print quality and dimensional accuracy.
              </p>
            </div>

            <div className="glass rounded-lg p-6">
              <h3 className="font-pirulen text-[#ADB5BD] text-sm tracking-wider mb-3">
                RELIABILITY
              </h3>
              <p className="text-[#ADB5BD] opacity-70 text-sm">
                Our designs have been tested across multiple materials and printer configurations.
              </p>
            </div>

            <div className="glass rounded-lg p-6">
              <h3 className="font-pirulen text-[#ADB5BD] text-sm tracking-wider mb-3">
                SUPPORT
              </h3>
              <p className="text-[#ADB5BD] opacity-70 text-sm">
                We're committed to helping our community succeed with detailed specs and guidance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
