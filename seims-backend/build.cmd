@echo off
rd /s /q target 2>nul
mvn install %*
