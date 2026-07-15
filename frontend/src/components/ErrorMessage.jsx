const ErrorMessage = ({message}) => {

    return(

        <div className="text-center py-20">

            <h2 className="text-red-500 text-2xl">

                {message}

            </h2>

        </div>

    )

}

export default ErrorMessage
