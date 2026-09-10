DOCKER = docker
COMPOSE_FILE = ./docker-compose.yml
ENV = ./.env
USERNAME = $(shell whoami)
HOME = /home/${USERNAME}

all: build

build:
	@mkdir -p ${HOME}/data/
	@mkdir -p ${HOME}/data/postgres
	@${DOCKER} compose -f ${COMPOSE_FILE} --env-file ${ENV} up -d
	
start:
	@${DOCKER} compose -f ${COMPOSE_FILE} --env-file ${ENV} up

status:
	@${DOCKER} compose ps
	
logs:
	@${DOCKER} compose logs

stop:
	@${DOCKER} compose -f ${COMPOSE_FILE} stop

clean:
	@${DOCKER} compose down -v

fclean:
	@${DOCKER} compose down --rmi all -v

re: fclean build

.PHONY: all clean fclean re start stop logs status
