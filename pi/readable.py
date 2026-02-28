#!/usr/local/src/pyenv/shims/python
# -*- coding: utf_8 -*-

import json
import sys
import CaboCha
import re
import html
import datetime
import logging
logging.basicConfig(filename='./_logging_python/logger_%s.log' % datetime.datetime.now().strftime('%Y%m%d'))
logger = logging.getLogger()

c = CaboCha.Parser()

try:
  args = json.loads(input())
  persed = c.parseToString(args['text']).split('\n')
  ret_novel = ''
  for a in persed:
    ret_novel += html.escape(a, quote=True) + '<br>'
  print('{"exchanged_novel": "' +  ret_novel + '"}')
except Exception as e:
  logger.warn(e)
  ret_browse = 'input error.'
  print('{"exchanged_novel": "' +  ret_novel.replace('\\', '\\\\') + '"}')
  sys.exit(0)
# プログラム的に処理しやすいフォーマット
#tree =  c.parse(sentence)
#print(tree.toString(CaboCha.FORMAT_LATTICE))
''' 
try:
  ret_novel = ''
  ret_browse = ''
  for text in texts:
    ret = exec_mecab(text)
    ret_novel += ret['tmp_novel'] + '\\n'
    ret_browse += ret['tmp_browse'] + '<br>\\n'
except Exception as e:
  logger.warn(e)
  ret_novel = 'Error has Occured in analyzing proccess.'
  ret_browse = 'Error has Occured in analyzing proccess.'
print('{"exchanged_novel": "' +  ret_novel.replace('"', '\\"') + '", "exchanged_browse": "' +  ret_browse + '"}')
'''