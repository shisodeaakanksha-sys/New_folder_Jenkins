pipeline {
    agent any

    environment {
        DOCKERHUB_CREDENTIALS = 'dockerhub-creds'
        SONARQUBE_ENV = 'SonarQube'
        BACKEND_IMAGE = 'aakankshas3107/netflix-backend'
        FRONTEND_IMAGE = 'aakankshas3107/netflix-frontend'
    }

    stages {
        stage('Build Backend') {
            steps {
                dir('backend') {
                    sh '''
            	    mvn -version
            	    mvn clean package -DskipTests
            	    '''
                }
            }
        }

        stage('SonarQube Analysis') {
 	   steps {
        	dir('backend') {
            	   withSonarQubeEnv('SonarQube') {
                	withCredentials([string(credentialsId: 'sonar-token', variable: 'SONAR_TOKEN')]) {
                    	sh '''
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
                timeout(time: 10, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }

        stage('Trivy Filesystem Scan') {
            steps {
                sh 'trivy fs .'
            }
        }

        stage('Build Backend Image') {
            steps {
                dir('backend') {
                    sh 'docker build -t $BACKEND_IMAGE:latest .'
                }
            }
        }

        stage('Build Frontend Image') {
            steps {
                dir('frontend') {
                    sh 'docker build -t $FRONTEND_IMAGE:latest .'
                }
            }
        }

        stage('Trivy Image Scan') {
 	   steps {
        	sh '''
        	docker run --rm \
          	 -v /var/run/docker.sock:/var/run/docker.sock \
          	 -v /tmp:/tmp \
          	 aquasec/trivy:latest image $BACKEND_IMAGE:latest

        	docker run --rm \
          	 -v /var/run/docker.sock:/var/run/docker.sock \
          	 -v /tmp:/tmp \
          	 aquasec/trivy:latest image $FRONTEND_IMAGE:latest
        	'''
    }
}
        stage('Push Images') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {

                    sh '''
                    echo $DOCKER_PASS | docker login -u $DOCKER_USER --password-stdin

                    docker push $BACKEND_IMAGE:latest
                    docker push $FRONTEND_IMAGE:latest

                    docker logout
                    '''
                }
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                docker compose down || true
                docker compose up -d
                '''
            }
        }
    }

    post {
        always {
            deleteDir()
        }

        success {
            echo 'Pipeline completed successfully.'
        }

        failure {
            echo 'Pipeline failed.'
        }
    }
}
