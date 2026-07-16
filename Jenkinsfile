pipeline {

    agent any


    environment {

        BACKEND_IMAGE = "your-dockerhub-username/netflix-backend"
        FRONTEND_IMAGE = "your-dockerhub-username/netflix-frontend"

    }


    stages {


        stage('Checkout Code') {

            steps {

                echo "Checking out source code"

                checkout scm

            }

        }



        stage('Build Backend') {

            steps {

                dir('backend') {

                    sh '''
                    
                    echo "Building Spring Boot Application"

                    mvn clean package -DskipTests

                    '''

                }

            }

        }



        stage('Run Tests') {

            steps {

                dir('backend') {

                    sh '''

                    echo "Running Tests"

                    mvn test

                    '''

                }

            }

        }



        stage('SonarQube Analysis') {

            steps {

                dir('backend') {


                    withSonarQubeEnv('SonarQube') {


                        withCredentials([
                            string(
                                credentialsId: 'sonar-token',
                                variable: 'SONAR_TOKEN'
                            )
                        ]) {


                            sh '''

                            echo "Starting SonarQube Analysis"


                            mvn sonar:sonar \
                            -Dsonar.projectKey=Netflix \
                            -Dsonar.projectName=Netflix \
                            -Dsonar.java.binaries=target/classes \
                            -Dsonar.token=$SONAR_TOKEN


                            '''

                        }

                    }

                }

            }

        }




        stage('Quality Gate') {

            steps {


                timeout(
                    time: 10,
                    unit: 'MINUTES'
                ) {


                    waitForQualityGate(
                        abortPipeline: true
                    )


                }

            }

        }





        stage('Build Backend Image') {


            steps {


                sh '''

                echo "Building Backend Docker Image"


                docker build \
                -t $BACKEND_IMAGE:$BUILD_NUMBER \
                ./backend


                '''

            }

        }





        stage('Build Frontend Image') {


            steps {


                sh '''

                echo "Building Frontend Docker Image"


                docker build \
                -t $FRONTEND_IMAGE:$BUILD_NUMBER \
                ./frontend


                '''

            }

        }






        stage('Push Docker Images') {


            steps {


                withCredentials([

                    usernamePassword(
                        credentialsId: 'dockerhub-credentials',
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_PASS'
                    )

                ]) {


                    sh '''

                    echo "Logging into DockerHub"


                    echo $DOCKER_PASS | docker login \
                    -u $DOCKER_USER \
                    --password-stdin



                    echo "Pushing Backend Image"


                    docker push \
                    $BACKEND_IMAGE:$BUILD_NUMBER



                    echo "Pushing Frontend Image"


                    docker push \
                    $FRONTEND_IMAGE:$BUILD_NUMBER



                    '''


                }

            }

        }





        stage('Deploy') {


            steps {


                sh '''

                echo "Deploying Application"


                docker compose down || true


                docker compose up -d



                '''

            }

        }



    }



    post {



        success {


            echo """

            ==================================
              Netflix DevSecOps Pipeline Passed
            ==================================

            """

        }



        failure {


            echo """

            ==================================
              Netflix DevSecOps Pipeline Failed
            ==================================

            """

        }



        always {


            deleteDir()


        }


    }


}
