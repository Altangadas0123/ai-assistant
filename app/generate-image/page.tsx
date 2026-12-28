import { PromptInput } from "../_components";
import { ImagePageContent } from "./_components/ImagePageContext"; 

const Page = () => (
  <ImagePageContent>
    <PromptInput mode="image"  />
  </ImagePageContent>
);

export default Page;