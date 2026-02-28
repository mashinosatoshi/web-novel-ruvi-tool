import Logger from 'log4js'

Logger.configure({
  appenders: {
    app: {
      type: 'dateFile',
      filename: './_logging_node/application.log',
      pattern: 'yyyyMMdd.log',
    },
  },
  categories: {
    default: { appenders: ['app'], level: 'all' },
  },
})
export default function (req) {
  const logger = Logger.getLogger()
  logger.level = 'all'
  logger.info(req.body)
}
