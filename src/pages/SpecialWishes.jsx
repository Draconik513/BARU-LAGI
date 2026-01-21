import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import vidioWishes from "../assets/videos/Wishes.mp4";

const SpecialWishes = ({ isIOS }) => {
  const [showHeart, setShowHeart] = useState(false);

  const wishes = `
Mas 🥹🤍 Adek tahu mas bukan orang yang selalu ingin menunjukkan kalau mas itu baik. Tapi, di tahun ke 28, tepat di tanggal dan hari ini. Ada seseorang yang dilahirkan di dunia 28 tahun yang lalu 🎂✨ Justru ini adalah bukti bahwa mas adalah salah satu dari milyaran orang yang berhak punya dunia atas kebaikannya mas ☺️ Adek cuma berdoa semoga mas selalu dalam lindungan Allah SWT 😇, diberi kesehatan, kekuatan, keberkahan dalam hidup dan memperoleh kebahagiaan yang tiada akhir 🌈🌤️

Adek tahu hidup tidak selalu mudah 🥹 Tapi adek ingin mas tahu kalau mas jangan pernah merasa sendirian. Karena setelah hari itu datang, adek jadi salah satu orang yang akan support apapun kebaikan yang mas ambil dalam hidup ini ☺️🤗 Kalau mas butuh aku jadi cheerleader dadakan aku bisa kok 🤣 asal pas lagi gak moodswing aja yaa 🤪✌🏻Kalau di depan orang-orang mungkin mas harus menunjukkan mas kuat, tapi mas boleh kapan pun merasa capeknya ke adek. Asal itu buat mas tenang. Boleh kok melampiaskan marah, kesal, dan sedihnya ke adek. Kita proses emosi itu bareng-bareng. Kalo mau hehe...

Semoga di setiap langkahnya mas selalu diberkahi oleh Allah SWT 🕌 dan apapun impian yang mas proses dari kemarin, hari ini atau besok segera Allah wujudkan dengan pencapaian yang memang mas tunggu-tunggu sejak lama 🤩🥳 Mas tahu nggak???? Mas itu punya hati yang tulus 🤍 senyum yang menenangkan ☺️ dan jiwa yang tangguh tegar dan hebat 💪🏻👏🏻 That's why I do always so prouuuuuud of you whatever who you are 🥹😎

Adek mau mas tahu kalo adek percaya kalo mas bisa jadi lebih baik lagi dan tambah dewasa, juga bijak dalam menjalani setiap fase hidup yang makin-makin ini 🤕😁😚 Because I know that you are strong, you are amazing, and you deserve to be a better person than previous phase👏🏻💪🏻 Jangan pernah ragu sama kehebatan mas sendiri yaa. Sudah waktunya mas memproses semuanya jadi kebahagiaan. Don't forget to smile 🤪✌🏻Once more, you are the light of many people in this world, termasuk mama, ayah dan adek-adeknya mas. Of course, I want to be the one of that people either. Candaaaa🤪

Oh iyaa, kalau semisal nanti mas ragu lagi, dan di waktu itu aku lagi ga ada di sampingnya mas, tolong tetap ingat doa-doa adek ini yaa 🤍🤗. Semoga mas selalu dikelilingi orang-orang baik😍, rezeki yang mengalir berkah💰💵🤑, dan cinta yang tulus dari segala arah🥰😍💘. Kalau masih boleh, bisa kok dari adek juga hehehe ❤️🤪

Maaf kalo adek sayang mas. Rasa sayang sebagai sahabat, teman tengkar, teman diem-dieman, sebagai adek, atau rasa-rasa yang lain (termasuk jadi Terang bulan rasa coklat dan taburan kacang yang mas sukai wkwk) 🍫🥜 Asal jangan disuruh jadi rasa Durian aja yahhh OH NOOOO NOOOO 🤢🤮
  `;

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 to-purple-100 p-4 flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl w-full"
      >
        <h1 className="text-4xl font-bold text-center text-pink-600 mb-8">
          Pesan Spesial Untukmu
        </h1>

        <div className="mb-8">
          <video
            autoPlay
            loop
            muted
            playsInline
            webkit-playsinline="true"
            x-webkit-airplay="allow"
            className="w-full max-w-md mx-auto rounded-lg shadow-xl"
          >
            <source src={vidioWishes} type="video/mp4" />
          </video>
        </div>

        <motion.div
          whileHover={{ scale: isIOS ? 1 : 1.01 }}
          className="bg-white bg-opacity-80 backdrop-blur-sm p-6 rounded-xl shadow-lg mb-8"
        >
          <div className="prose max-w-none">
            {wishes.split("\n").map((paragraph, i) => (
              <p key={i} className="text-pink-800 mb-4 text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>

        <div className="flex justify-center">
          <motion.button
            whileHover={{ scale: isIOS ? 1 : 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowHeart(!showHeart)}
            className="relative overflow-hidden bg-pink-500 text-white px-6 py-3 rounded-full shadow-lg"
          >
            <span className="button-text">
              {showHeart ? "Sembunyikan Cintaku" : "Lihat Cintaku"}
            </span>
          </motion.button>
        </div>

        <AnimatePresence>
          {showHeart && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50"
            >
              <motion.div
                className="relative text-pink-500"
                animate={{ scale: [1, 1.1, 1], opacity: [0.9, 1, 0.9] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="text-[12rem] select-none text-center">❤️</div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-3xl font-bold drop-shadow-lg">
                  Mas Ricky 💖
                </div>
                <div className="text-white text-lg text-center mt-4">
                  Happy birthday, I'm still proud of you 🤗
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default SpecialWishes;
