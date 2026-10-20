DOCKER = docker
COMPOSE_FILE = ./docker-compose.yml
COMPOSE = sh docker/compose.sh
ENV = ./.env
USERNAME = $(shell whoami)
HOME = /home/${USERNAME}

all: build

build:
	@mkdir -p ${HOME}/data/
	@mkdir -p ${HOME}/data/postgres
	@mkdir -p ${HOME}/data/caddy_data
	@${COMPOSE} -f ${COMPOSE_FILE} --env-file ${ENV} up -d --build --force-recreate
	
start:
	@${COMPOSE} -f ${COMPOSE_FILE} --env-file ${ENV} up

status:
	@${COMPOSE} ps
	
logs:
	@${COMPOSE} logs

stop:
	@${COMPOSE} -f ${COMPOSE_FILE} stop

clean:
	@${COMPOSE} down -v

fclean:
	@${DOCKER} compose down --rmi all -v

re: fclean build

.PHONY: all clean fclean re start stop logs status
