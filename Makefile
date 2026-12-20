.PHONY: build serve clean

build:
	HUGO_ENVIRONMENT=production hugo --gc --minify

serve:
	hugo server -D

clean:
	rm -rf public resources hugo_stats.json .hugo_build.lock
