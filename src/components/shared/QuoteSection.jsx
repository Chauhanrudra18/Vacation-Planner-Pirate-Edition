function QuoteSection({ wisdom }) {

  return (

    <div className="absolute top-[33%] left-[4%] w-[42%] text-[#4b2e1e] font-bold">

      <h2 className="font-['Cinzel'] text-2xl leading-relaxed text-center">

        {
          wisdom
            ? wisdom
            : (
              <>
                कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।
                <br />
                मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥
              </>
            )
        }

      </h2>

      <br />

      <p className="font-['Cinzel'] mt-4 text-center text-3xl tracking-widest">

        {
          wisdom
            ? "Bhagavad Gita"
            : "Bhagavad Gita"
        }

      </p>

    </div>

  );
}

export default QuoteSection;