
import DisplayQuestions from "../../_components/display-question/display-questions";


type PageProps = {
  params: { id: string; slug: string };
};

export default async function Page({ params }: PageProps) {
  const { id, slug } = params;

  

    

    return (
      <div className="p-6 bg-white">
        
        <DisplayQuestions exID={id} slug={slug}/>
      </div>
    );
  } 



    
  
