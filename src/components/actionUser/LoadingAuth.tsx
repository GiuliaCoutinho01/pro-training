import { Form } from "@/UI/Form";
import PrimaryTitle from "@/UI/Form/PrimaryTitle";

export default function LoadingAuth(){
    return(
          <Form.Root>
                <PrimaryTitle title="Login" />
                <div className="flex justify-center items-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <span className="ml-2">Verificando autenticação...</span>
                </div>
              </Form.Root>
    )
}