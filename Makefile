run:
	npm run dev

test:
	npm run test

ready:
	git add . && git commit && git push

test-cov:
	npm run test:cov

# git
save:
	git add . && git commit